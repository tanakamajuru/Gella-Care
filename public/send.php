<?php
/**
 * Gella Care — contact & referral form handler
 * Receives form submissions and emails them to the inbox below
 * using the hosting account's own mail server (PHP mail()).
 *
 * The website forms POST here (/send.php). This file must sit in the
 * same folder as index.html (the web root).
 */

// ---------- Settings (edit these if needed) ----------
$TO         = 'admin@gellacareservices.net';     // where submissions are delivered
$FROM_EMAIL = 'admin@gellacareservices.net';     // real mailbox on your domain (good deliverability)
$FROM_NAME  = 'Gella Care Website';
// -----------------------------------------------------

header('Content-Type: application/json; charset=utf-8');

// Only accept POST requests
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
  exit;
}

// Spam honeypot: genuine users leave this empty; bots tend to fill everything
if (!empty($_POST['_gotcha'])) {
  echo json_encode(['ok' => true]); // silently accept + discard
  exit;
}

// Strip line breaks so values can't inject extra email headers
function clean($v) {
  $v = is_string($v) ? trim($v) : '';
  return str_replace(["\r", "\n"], ' ', $v);
}

$type = clean($_POST['formType'] ?? '');

if ($type === 'referral') {
  $subject = 'New Referral — Gella Care website';
  $fields = [
    'Your name'       => clean($_POST['your_name'] ?? ''),
    'Your role'       => clean($_POST['role'] ?? ''),
    'Email'           => clean($_POST['email'] ?? ''),
    'Phone'           => clean($_POST['phone'] ?? ''),
    'Person referred' => clean($_POST['person_name'] ?? ''),
    'Service required'=> clean($_POST['service'] ?? ''),
    'Consent given'   => !empty($_POST['consent']) ? 'Yes' : 'No',
  ];
  $message     = trim($_POST['details'] ?? '');
  $senderEmail = $fields['Email'];
  if ($fields['Your name'] === '' || $senderEmail === '' || $fields['Phone'] === '' || $message === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please fill in all required fields.']);
    exit;
  }
} elseif ($type === 'contact') {
  $subject = 'New Message — Gella Care website';
  $fields = [
    'Name'    => clean($_POST['name'] ?? ''),
    'Email'   => clean($_POST['email'] ?? ''),
    'Subject' => clean($_POST['subject'] ?? ''),
  ];
  $message     = trim($_POST['message'] ?? '');
  $senderEmail = $fields['Email'];
  if ($fields['Name'] === '' || $senderEmail === '' || $message === '') {
    http_response_code(422);
    echo json_encode(['ok' => false, 'error' => 'Please fill in all required fields.']);
    exit;
  }
} else {
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => 'Unknown form.']);
  exit;
}

// Validate the visitor's email address
if (!filter_var($senderEmail, FILTER_VALIDATE_EMAIL)) {
  http_response_code(422);
  echo json_encode(['ok' => false, 'error' => 'Please enter a valid email address.']);
  exit;
}

// Build a plain-text email body
$body = '';
foreach ($fields as $label => $value) {
  $body .= $label . ': ' . ($value !== '' ? $value : '-') . "\n";
}
$body .= "\nMessage:\n" . $message . "\n\n---\nSent from the gellacareservices.net website.\n";

// Email headers — sent FROM your domain, REPLY-TO the visitor
$headers = [];
$headers[] = 'From: ' . $FROM_NAME . ' <' . $FROM_EMAIL . '>';
$headers[] = 'Reply-To: ' . $senderEmail;
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/plain; charset=utf-8';

$sent = @mail($TO, $subject, $body, implode("\r\n", $headers));

if ($sent) {
  echo json_encode(['ok' => true]);
} else {
  http_response_code(500);
  echo json_encode(['ok' => false, 'error' => 'The email could not be sent. Please try again later.']);
}
