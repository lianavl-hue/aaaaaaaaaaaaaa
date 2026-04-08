function tampilData() {

    var nama = document.getElementById("nama").value;
	
	var kelas = document.getElementById("kelas").value;

    var umur = "";

    if (document.getElementById("u1").checked) {
        umur += "10-12 ";
    }
    if (document.getElementById("u2").checked) {
        umur += "13-15 ";
    }
    if (document.getElementById("u3").checked) {
        umur += "16-17 ";
    }

    var gender = "";
    if (document.getElementById("l").checked) {
        gender = "Laki-laki";
    } else if (document.getElementById("p").checked) {
        gender = "Perempuan";
    }

    var tingkat = "";
    if (document.getElementById("sd").checked) {
        tingkat = "SD";
    } else if (document.getElementById("smp").checked) {
        tingkat = "SMP";
    } else if (document.getElementById("sma").checked) {
        tingkat = "SMA";
    }

    document.getElementById("output").innerHTML =
        "<h3>Data Pelanggan:</h3>" +
        "<p>Nama: " + nama + "</p>" +
		"<p>Kelas: " + kelas + "</p>" +
        "<p>Umur: " + umur + "</p>" +
        "<p>Jenis Kelamin: " + gender + "</p>" +
        "<p>Tingkatan: " + tingkat + "</p>";
}

function clearData() {
    document.getElementById("output").innerHTML = "";
}