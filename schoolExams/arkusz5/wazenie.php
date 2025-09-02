<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Ważenie samochodów ciężarowych</title>
    <link rel="stylesheet" href="./styl.css">
</head>
<body>
<header id='one'><h1>Ważenie pojazdów we
Wrocławiu</h1></header>
    <header id="two">
    <img src="obraz1.png">
</header>
<aside id="left">
    <h2>Lokalizacje wag</h2>
    <ol>
        <?php
        $conn = mysqli_connect('localhost', 'root', '', 'wazenietirow');
        if(!$conn){
            die('Błąnd' . mysqli_error());
        }
        $pyt = mysqli_query($conn, "SELECT ulica FROM lokalizacje;");
        while($row = mysqli_fetch_assoc($pyt)){
            echo '<li>' . 'ulica ' . $row['ulica'] . '</li>';
        }
       
        ?>
    </ol>
    <h2>Kontakt</h2>
    <a href="mailto:wazenie@wroclaw.pl">napisz</a>
</aside>
<main id='midl'>
    <h2>Alerty</h2>
    <table>
        <tr>
            <th>rejestracja</th>
            <th>ulica</th>
            <th>waga</th>
            <th>dzień</th>
            <th>czas</th>
        </tr>
        <?php
      $pyt = mysqli_query($conn, "SELECT w.rejestracja, w.waga, w.dzien, w.czas, l.ulica FROM wagi w JOIN lokalizacje l ON w.lokalizacje_id = l.id where waga > 5;");
      while($row = mysqli_fetch_assoc($pyt)){
        echo '<tr>';
        echo '<td>' . $row['rejestracja'] . '</td>';
        echo '<td>' . $row['ulica'] . '</td>';
        echo '<td>' . $row['waga'] . '</td>';
        echo '<td>' . $row['dzien'] . '</td>';
        echo '<td>' . $row['czas'] . '</td>';
        echo '</tr>';
    }
     ?>
    </table>
    <?php
    mysqli_query($conn, "INSERT INTO wagi VALUES(null, 5, FLOOR(1 + (RAND() * 10)), 'DW12345', CURRENT_DATE, CURRENT_TIME);");
    Header('Refresh:10');
    mysqli_close($conn);
    ?>
</main>
<aside id='right'>
<img src="obraz2.png" class='sam'>
</aside>
    <footer>
        <p>Stronę wykonał:PESEL</p>
    </footer>
</body>
</html>