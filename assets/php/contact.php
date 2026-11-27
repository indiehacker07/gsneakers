<?php
/* =====================================================
   G-Sneakers contact form  (assets/php/contact.php)
   Receives the form from main.js and emails it to you.
   Needs a web host with PHP and working mail().
   ===================================================== */

// ---- settings: edit these ----
$TO_EMAIL   = 'contact@gsneakers.com';      // where messages are delivered
$FROM_EMAIL = 'no-reply@gsneakers.com';     // use an address on YOUR domain (hosts block others)
$SITE_NAME  = 'G-Sneakers';
// -------------------------------

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function reply($ok, $error = '', $code = 200) {
  http_response_code($code);
  echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $error]);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') reply(false, 'Invalid request.', 405);

// hidden field that real people never fill in (stops simple bots)
if (!empty($_POST['website'])) reply(true);

// remove line breaks so nobody can inject extra mail headers
function one_line($v) {
  return trim(preg_replace('/[\r\n]+/', ' ', strip_tags((string)$v)));
}

$name    = one_line($_POST['name']    ?? '');
$email   = one_line($_POST['email']   ?? '');
$subject = one_line($_POST['subject'] ?? '');
$message = trim(strip_tags((string)($_POST['message'] ?? '')));

if ($name === '' || $subject === '' || $message === '') {
  reply(false, 'Please fill in every field.', 422);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  reply(false, 'Please enter a valid email address.', 422);
}
if (mb_strlen($message) > 5000 || mb_strlen($subject) > 150 || mb_strlen($name) > 100) {
  reply(false, 'Your message is too long.', 422);
}

// one message every 30 seconds per visitor
session_start();
if (!empty($_SESSION['last_contact']) && time() - $_SESSION['last_contact'] < 30) {
  reply(false, 'Please wait a moment before sending another message.', 429);
}

$body =
  "New message from the $SITE_NAME website\n\n" .
  "Name:  $name\n" .
  "Email: $email\n\n" .
  "Message:\n$message\n";

$headers = [
  'From'         => "$SITE_NAME <$FROM_EMAIL>",
  'Reply-To'     => "$name <$email>",
  'Content-Type' => 'text/plain; charset=utf-8',
  'X-Mailer'     => 'PHP/' . phpversion()
];

$sent = mail($TO_EMAIL, "[$SITE_NAME] $subject", $body, $headers);

if (!$sent) reply(false, 'The message could not be sent right now. Please try again later.', 500);

$_SESSION['last_contact'] = time();
reply(true);
