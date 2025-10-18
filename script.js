// ambil elemen-elemen dari HTML 
const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

// event listener untuk submit form 
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = input.value.trim(); // mengambil teks dari input 

    // jika input kosong 
    if (text === "") { 
        errorMessage.textContent = "Field tidak boleh kosong";
        input.classList.add("invalid");
        return;
    }

    // jika input terisi 
    errorMessage.textContent = "";
    input.classList.remove("invalid");
    input.classList.add("valid");

    // buat elemen list baru 
    const li = document.createElement("li");
    li.textContent = text;

    // tambahkan ke daftar 
    list.appendChild(li);
    input.value = "";

}); 