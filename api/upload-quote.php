<?php
/**
 * Mattexx LLC — Hardened Hostinger Document Photo / PDF Quote & Lab Order Endpoint
 * Enforces: POST-only, Honeypot, MIME Magic-Byte Verification, 10 MB Limit, Anti-SSN Guard, & Multipart Attachment Delivery.
 */
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

// 1. Honeypot check
if (!empty($_POST['hp_doc_trap'])) {
    echo json_encode(['ok' => true]);
    exit;
}

$name  = trim((string)($_POST['client_name'] ?? ''));
$phone = trim((string)($_POST['client_phone'] ?? ''));
$email = trim((string)($_POST['client_email'] ?? ''));
$type  = trim((string)($_POST['doc_type'] ?? 'General Document / Lab Order'));
$notes = trim((string)($_POST['notes'] ?? ''));

if ($name === '' || $phone === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Missing required contact fields']);
    exit;
}

// 2. HIPAA / SSN pattern block
$ssnPattern = '/\b(?!000|666|9\d{2})\d{3}[-\s]?(?!00)\d{2}[-\s]?(?!0000)\d{4}\b/';
if (preg_match($ssnPattern, $notes) || preg_match($ssnPattern, $name)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'SSN pattern blocked for HIPAA security']);
    exit;
}

$to = 'coronadoe@mattexx.net';
$safeSubject = 'Mattexx LLC Photo/PDF Submission: ' . preg_replace('/[\r\n]+/', ' ', substr($type, 0, 80)) . ' — ' . preg_replace('/[\r\n]+/', ' ', substr($name, 0, 60));

$textBody  = "New Photo / PDF Submission from mattexx.net\n";
$textBody .= "==================================================\n";
$textBody .= "Category: {$type}\n";
$textBody .= "Client Name: {$name}\n";
$textBody .= "Phone / WhatsApp: {$phone}\n";
$textBody .= "Email: {$email}\n";
$textBody .= "Notes: {$notes}\n";

$hasAttachment = isset($_FILES['attachment']) && $_FILES['attachment']['error'] === UPLOAD_ERR_OK;

if ($hasAttachment) {
    $tmpPath  = $_FILES['attachment']['tmp_name'];
    $origName = preg_replace('/[^a-zA-Z0-9._-]/', '_', basename((string)$_FILES['attachment']['name']));
    $fileSize = (int)$_FILES['attachment']['size'];

    if ($fileSize <= 0 || $fileSize > 10 * 1024 * 1024) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'File exceeds 10 MB limit']);
        exit;
    }

    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mime  = $finfo->file($tmpPath);
    $allowedMimes = [
        'application/pdf',
        'image/jpeg',
        'image/png',
        'image/webp',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (!in_array($mime, $allowedMimes, true)) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'Unsupported file type']);
        exit;
    }

    $boundary = '==MattexxMultipart_' . bin2hex(random_bytes(12));
    $headers  = "From: Mattexx LLC Website <coronadoe@mattexx.net>\r\n";
    $headers .= "Reply-To: {$email}\r\n";
    $headers .= "MIME-Version: 1.0\r\n";
    $headers .= "Content-Type: multipart/mixed; boundary=\"{$boundary}\"\r\n";

    $fileData = chunk_split(base64_encode((string)file_get_contents($tmpPath)));

    $message  = "--{$boundary}\r\n";
    $message .= "Content-Type: text/plain; charset=\"UTF-8\"\r\n";
    $message .= "Content-Transfer-Encoding: 8bit\r\n\r\n";
    $message .= $textBody . "\r\n\r\n";
    $message .= "--{$boundary}\r\n";
    $message .= "Content-Type: {$mime}; name=\"{$origName}\"\r\n";
    $message .= "Content-Disposition: attachment; filename=\"{$origName}\"\r\n";
    $message .= "Content-Transfer-Encoding: base64\r\n\r\n";
    $message .= $fileData . "\r\n";
    $message .= "--{$boundary}--";

    $sent = @mail($to, $safeSubject, $message, $headers);
} else {
    $headers  = "From: Mattexx LLC Website <coronadoe@mattexx.net>\r\n";
    $headers .= "Reply-To: {$email}\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $sent = @mail($to, $safeSubject, $textBody, $headers);
}

if ($sent) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(503);
    echo json_encode(['ok' => false, 'error' => 'Mail transport unavailable']);
}
