import { languages } from "./bahasa.js";
import axios from "https://cdn.jsdelivr.net/npm/axios@1/dist/esm/axios.min.js";

//
const title_G = document.querySelector("h1").children[0];
const multiLanguage = document.querySelectorAll("select");
const flagCountry = document.querySelectorAll("#image-country");
const iconHumberger = document.querySelector("#humberger-icon");
const descriptionPage = document.querySelector("#description");
const buttonActionToFeauter = document.querySelector("#buttonAction");
const linkTextHome = document.querySelectorAll(".textHome");
const linkTextFeature = document.querySelectorAll(".textFeature");
const inputSearchProfile = document.querySelector("#inputPlaceholder");
const buttonSearchProfile = document.querySelector("#buttonSearch");

// console.log(linkTextFeature);
const imgProfile = document.querySelector("#imgProfile");
const namaProfile = document.querySelector("#namaAccount");
const usernameProfile = document.querySelector("#usernameAccount");
const bioProfile = document.querySelector("#bioAccount");
const locProfile = document.querySelector("#locAcount");
const compProfile = document.querySelector("#companyAcoount");
const repoProfile = document.querySelector("#repoAccount");
const followersProfile = document.querySelector("#followersAcoount");
const followingProfile = document.querySelector("#followingAccount");
const linkProfile = document.querySelector("#linkAccount");
const joinProfile = document.querySelector("#joinAccount");

const cardResultProfile = document.querySelector("#resultProfileSearch");

// Loop animation for letter G
setTimeout(() => {
  title_G.classList.add("motion-preset-seesaw");
}, 4000);
// Loop animation for letter G - end

multiLanguage.forEach((select) => {
  select.addEventListener("change", () => {
    console.log(select.value);
    switch (select.value) {
      case "id": {
        changeFlagCountry("bendera-indonesia.svg");
        changeLanguagePage("id");
        break;
      }
      case "en": {
        changeFlagCountry("bendera-amerika&inggris.svg");
        changeLanguagePage("en");
        break;
      }
      case "cn": {
        changeFlagCountry("bendera-china.svg");
        changeLanguagePage("cn");
        break;
      }
    }
  });
});

function changeFlagCountry(nameFlagCountry) {
  if (window.getComputedStyle(iconHumberger).display === "none") {
    flagCountry[0].setAttribute("src", `../assets/images/${nameFlagCountry} `);
  } else if (window.getComputedStyle(iconHumberger).display === "flex") {
    flagCountry[1].setAttribute("src", `../assets/images/${nameFlagCountry} `);
  }
}

function changeLanguagePage(whatLanguage) {
  switch (whatLanguage) {
    case "id": {
      descriptionPage.textContent = languages.bahasaIndonesia.description;
      buttonActionToFeauter.textContent = languages.bahasaIndonesia.buttonText;
      linkTextHome.forEach((text) => {
        text.textContent = languages.bahasaIndonesia.textHome;
      });
      linkTextFeature.forEach((text) => {
        text.textContent = languages.bahasaIndonesia.textFeature;
      });
      inputSearchProfile.setAttribute(
        "placeholder",
        languages.bahasaIndonesia.placeholder,
      );
      buttonSearchProfile.textContent = languages.bahasaIndonesia.buttonSearch;
      break;
    }
    case "en": {
      descriptionPage.textContent = languages.bahasaInggris.description;
      buttonActionToFeauter.textContent = languages.bahasaInggris.buttonText;
      linkTextHome.forEach((text) => {
        text.textContent = languages.bahasaInggris.textHome;
      });
      linkTextFeature.forEach((text) => {
        text.textContent = languages.bahasaInggris.textFeature;
      });
      inputSearchProfile.setAttribute(
        "placeholder",
        languages.bahasaInggris.placeholder,
      );
      buttonSearchProfile.textContent = languages.bahasaInggris.buttonSearch;
      break;
    }
    case "cn": {
      descriptionPage.textContent = languages.bahasaMandarin.description;
      buttonActionToFeauter.textContent = languages.bahasaMandarin.buttonText;
      linkTextHome.forEach((text) => {
        text.textContent = languages.bahasaMandarin.textHome;
      });
      linkTextFeature.forEach((text) => {
        text.textContent = languages.bahasaMandarin.textFeature;
      });
      inputSearchProfile.setAttribute(
        "placeholder",
        languages.bahasaMandarin.placeholder,
      );
      buttonSearchProfile.textContent = languages.bahasaMandarin.buttonSearch;
      break;
    }
  }
}

// Search profile github
buttonSearchProfile.addEventListener("click", async (e) => {
  e.preventDefault();
  try {
    const searchProfile = inputSearchProfile.value.trim();
    if (searchProfile === "") {
      return;
    }

    const reqSearch = await axios.get(
      `https://api.github.com/users/${searchProfile}`,
    );

    cardResultProfile.classList.remove("hidden");

    const {
      avatar_url,
      name,
      login,
      bio,
      html_url,
      company,
      location,
      public_repos,
      followers,
      following,
      created_at,
    } = reqSearch.data;
    // console.log(reqSearch.data);

    imgProfile.setAttribute("src", avatar_url);
    namaProfile.textContent = name || login;
    usernameProfile.textContent = "@" + login;
    bioProfile.textContent = bio || "No bio yet";
    locProfile.textContent = location || " N/A";
    compProfile.textContent = company || "N/A";
    repoProfile.textContent = public_repos;
    followersProfile.textContent = followers;
    followingProfile.textContent = following;
    linkProfile.setAttribute("href", html_url);
    joinProfile.textContent = formatDate(created_at);
  } catch (error) {
    tampilkanPesanError(error.responses);
    console.log(error.responses);
  }
});

function tampilkanPesanError(pesan) {
  Toastify({
    text: pesan || `${inputSearchProfile.value} tidak ditemuka!`,
    duration: 3000, // Lama tampil dalam milidetik (3000 = 3 detik)
    close: true, // Menampilkan tombol 'X' untuk menutup manual
    gravity: "top", // Posisi vertikal: "top" atau "bottom"
    position: "right", // Posisi horizontal: "left", "center", atau "right"
    stopOnFocus: true, // Waktu mundur berhenti jika kursor diarahkan ke notifikasi
    style: {
      background: "linear-gradient(to right, #ef4444, #dc2626)", // Warna merah untuk error
      borderRadius: "10px",
      fontFamily: "sans-serif",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
    },
  }).showToast();
}

function formatDate(isoDate) {
  const data = new Date(isoDate);

  return data.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
