<?php
// Primește formularele de ofertă și de contact și le trimite pe email.
// Configurare: adresa care primește cererile.
$DESTINATAR = 'office@starsecurity.ro';           // TODO: adresa reală
$EXPEDITOR  = 'site@starsecurity.ro';             // trebuie să fie pe domeniul site-ului (SPF)

header('X-Robots-Tag: noindex');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: /oferta', true, 303);
    exit;
}

// Capcană pentru roboți: câmpul ascuns trebuie să rămână gol.
if (!empty($_POST['website'])) {
    header('Location: /oferta/multumim', true, 303);
    exit;
}

function curat($v, $max = 2000) {
    if (is_array($v)) { $v = implode(', ', $v); }
    $v = trim(strip_tags((string) $v));
    $v = str_replace(["\r", "\0"], '', $v);
    return mb_substr($v, 0, $max);
}

$tip     = curat($_POST['tip'] ?? 'oferta', 20) === 'mesaj' ? 'mesaj' : 'oferta';
$nume    = curat($_POST['nume'] ?? '', 120);
$telefon = curat($_POST['telefon'] ?? '', 40);
$email   = filter_var(curat($_POST['email'] ?? '', 160), FILTER_VALIDATE_EMAIL) ?: '';
$gdpr    = ($_POST['gdpr'] ?? '') === 'da';

if ($nume === '' || !preg_match('/[0-9]{6,}/', preg_replace('/\D/', '', $telefon)) || !$gdpr) {
    http_response_code(422);
    echo '<!doctype html><meta charset="utf-8"><p>Vă rugăm să completați numele, un număr de telefon valid și acordul GDPR. <a href="javascript:history.back()">Înapoi</a></p>';
    exit;
}

$campuri = [
    'Tip cerere'       => $tip === 'mesaj' ? curat($_POST['subiect'] ?? 'Mesaj', 60) : 'Cerere ofertă',
    'Nume'             => $nume,
    'Telefon'          => $telefon,
    'Email'            => $email,
    'Obiectiv'         => curat($_POST['obiectiv'] ?? '', 120),
    'Zona'             => curat($_POST['zona'] ?? '', 120),
    'Servicii'         => curat($_POST['servicii'] ?? '', 500),
    'Adresa obiectiv'  => curat($_POST['adresa'] ?? '', 300),
    'Mesaj'            => curat($_POST['mesaj'] ?? '', 4000),
    'Trimis la'        => date('d.m.Y H:i'),
    'IP'               => $_SERVER['REMOTE_ADDR'] ?? '',
];

$corp = '';
foreach ($campuri as $k => $v) {
    if ($v !== '') { $corp .= $k . ': ' . $v . "\n"; }
}

$subiect = ($tip === 'mesaj' ? '[Site] ' . $campuri['Tip cerere'] : '[Site] Cerere ofertă') . ' – ' . $nume;
$antete = [
    'From: Star Systems Security <' . $EXPEDITOR . '>',
    'Content-Type: text/plain; charset=UTF-8',
];
if ($email !== '') { $antete[] = 'Reply-To: ' . $email; }

$ok = mail($DESTINATAR, '=?UTF-8?B?' . base64_encode($subiect) . '?=', $corp, implode("\r\n", $antete));

// Copie locală, în caz că emailul nu pleacă (folder protejat prin .htaccess).
$dir = __DIR__ . '/cereri';
if (!is_dir($dir)) { @mkdir($dir, 0750, true); }
@file_put_contents($dir . '/' . date('Y-m') . '.log', $corp . str_repeat('-', 40) . "\n", FILE_APPEND | LOCK_EX);

header('Location: /oferta/multumim', true, 303);
exit;
