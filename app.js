const zamowienie = document.getElementById("okno-zamowienia");

document.getElementById("przycisk-kup").onclick = function() {
    zamowienie.showModal();
};

document.getElementById("zamknij-zamowienie").onclick = function() {
    zamowienie.close();
};