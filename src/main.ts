import "./style.css";
import "leaflet/dist/leaflet.css";
import L from "leaflet";


// ======================================================
// APP
// ======================================================

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
  throw new Error("App element not found");
}


// ======================================================
// UI
// ======================================================

app.innerHTML = `

<div class="page">

  <!-- ================================================
       NAVBAR
  ================================================= -->

  <header class="navbar">

    <div class="brand">

      <div class="logo-box">
        🌿
      </div>

      <div class="brand-text">

        <h1>பசுமை பறவை</h1>

        <p>
          சுற்றுச்சூழல் கண்காணிப்பு தளம்
        </p>

      </div>

    </div>


    <nav class="navigation">

      <a href="#home" class="active">
        முகப்பு
      </a>

      <a href="#monitoring">
        கண்காணிப்பு
      </a>

      <a href="#reports">
        அறிக்கைகள்
      </a>

      <a href="#about">
        பற்றி
      </a>

    </nav>


    <button
      class="location-button"
      id="locationButton"
    >
      📍 என் இருப்பிடம்
    </button>

  </header>



  <!-- ================================================
       HERO
  ================================================= -->

  <section
    class="hero"
    id="home"
  >

    <div class="hero-content">

      <div class="live-badge">

        <span class="live-dot"></span>

        நேரடி சுற்றுச்சூழல் கண்காணிப்பு

      </div>


      <h2>

        இயற்கையை

        <span>
          பாதுகாப்போம்
        </span>

      </h2>


      <p class="hero-description">

        செயற்கை நுண்ணறிவு மற்றும் நவீன தொழில்நுட்பத்தின்
        உதவியுடன் நமது சுற்றுச்சூழலை கண்காணித்து,
        மாற்றங்களை விரைவாக கண்டறிந்து,
        பாதுகாப்பான எதிர்காலத்தை உருவாக்குவோம்.

      </p>


      <div class="hero-actions">

        <button
          class="primary-button"
          id="startMonitoring"
        >
          கண்காணிப்பை தொடங்கு →
        </button>


        <button
          class="secondary-button"
          id="viewReports"
        >
          அறிக்கைகளை பார்க்க
        </button>

      </div>


      <div class="tech-list">

        <span>
          🛰️ GPS
        </span>

        <span>
          🚁 Drone
        </span>

        <span>
          🤖 AI
        </span>

        <span>
          🌍 Live Map
        </span>

      </div>

    </div>



    <div class="hero-visual">

      <div class="hero-ring ring-one"></div>

      <div class="hero-ring ring-two"></div>


      <div class="health-card">

        <div class="health-tree">
          🌳
        </div>

        <h3>
          பசுமையான சூழல்
        </h3>

        <p>
          சுற்றுச்சூழல் நலமாக உள்ளது
        </p>


        <div class="health-track">

          <div class="health-value"></div>

        </div>


        <div class="health-number">
          94.8% நலம்
        </div>

      </div>

    </div>

  </section>



  <!-- ================================================
       STATISTICS
  ================================================= -->

  <section
    class="stats"
    id="monitoring"
  >

    <div class="stat-card">

      <div class="stat-icon green">
        🌳
      </div>

      <div>

        <p>
          கண்காணிக்கப்படும் பகுதிகள்
        </p>

        <h3>
          24
        </h3>

        <span>
          +12% இந்த மாதம்
        </span>

      </div>

    </div>


    <div class="stat-card">

      <div class="stat-icon blue">
        📍
      </div>

      <div>

        <p>
          கண்காணிப்பு இடங்கள்
        </p>

        <h3>
          18
        </h3>

        <span>
          தற்போது செயல்பாட்டில்
        </span>

      </div>

    </div>


    <div class="stat-card">

      <div class="stat-icon orange">
        🚨
      </div>

      <div>

        <p>
          விழிப்பூட்டல்கள்
        </p>

        <h3>
          12
        </h3>

        <span class="warning-text">
          5 கவனம் தேவை
        </span>

      </div>

    </div>


    <div class="stat-card">

      <div class="stat-icon purple">
        🤖
      </div>

      <div>

        <p>
          AI பகுப்பாய்வுகள்
        </p>

        <h3>
          148
        </h3>

        <span>
          இந்த வாரம்
        </span>

      </div>

    </div>

  </section>



  <!-- ================================================
       MAIN DASHBOARD
  ================================================= -->

  <section class="dashboard-grid">


    <!-- MAP -->

    <div class="dashboard-card map-card">

      <div class="card-header">

        <div>

          <small>
            நேரடி கண்காணிப்பு
          </small>

          <h2>
            சுற்றுச்சூழல் வரைபடம்
          </h2>

        </div>


        <div class="map-live">

          <span></span>

          LIVE

        </div>

      </div>


      <div
        id="liveMap"
        class="live-map"
      ></div>


      <div class="map-footer">

        <div>

          <span class="green-dot"></span>

          கண்காணிப்பு செயலில்

        </div>

        <div>
          4 இடங்கள்
        </div>

      </div>

    </div>



    <!-- UPLOAD -->

    <div class="dashboard-card upload-card">

      <div class="card-header">

        <div>

          <small>
            செயற்கை நுண்ணறிவு
          </small>

          <h2>
            படத்தை பதிவேற்றுக
          </h2>

        </div>


        <span class="ready">
          AI தயார்
        </span>

      </div>


      <div
        class="upload-area"
        id="uploadArea"
      >

        <div class="upload-icon">
          ☁️
        </div>


        <h3>
          சுற்றுச்சூழல் படத்தை பதிவேற்றவும்
        </h3>


        <p>
          படத்தை இங்கே இழுத்து விடவும்
          அல்லது சாதனத்திலிருந்து தேர்வு செய்யவும்.
        </p>


        <input
          type="file"
          id="fileInput"
          accept="image/png,image/jpeg,image/jpg"
          hidden
        />


        <button
          class="primary-button"
          id="chooseImage"
        >
          📁 படத்தை தேர்வு செய்க
        </button>


        <small>
          JPG / PNG • அதிகபட்சம் 10MB
        </small>

      </div>


      <div id="preview"></div>

    </div>

  </section>



  <!-- ================================================
       REPORTS
  ================================================= -->

  <section
    class="reports"
    id="reports"
  >

    <div class="section-header">

      <div>

        <small>
          சமீபத்திய தகவல்கள்
        </small>

        <h2>
          சுற்றுச்சூழல் அறிக்கைகள்
        </h2>

      </div>


      <button class="outline-small">
        அனைத்தையும் பார்க்க →
      </button>

    </div>


    <div class="reports-grid">


      <div class="report-card">

        <div class="report-top">

          <span class="success">
            ✓ நலமான நிலை
          </span>

          <small>
            இன்று
          </small>

        </div>


        <div class="report-icon forest">
          🌳
        </div>


        <h3>
          வனப்பகுதி பகுப்பாய்வு
        </h3>


        <p>
          தாவர அடர்த்தி மற்றும் சுற்றுச்சூழல்
          நிலை நன்றாக உள்ளது.
        </p>


        <div class="progress">

          <span style="width:92%"></span>

        </div>


        <div class="report-score">

          <span>
            நல மதிப்பெண்
          </span>

          <strong>
            92%
          </strong>

        </div>

      </div>



      <div class="report-card">

        <div class="report-top">

          <span class="warning">
            ⚠ எச்சரிக்கை
          </span>

          <small>
            நேற்று
          </small>

        </div>


        <div class="report-icon fire">
          🔥
        </div>


        <h3>
          தீ அபாயம்
        </h3>


        <p>
          கண்காணிக்கப்படும் பகுதியில்
          அதிக வெப்பநிலை கண்டறியப்பட்டுள்ளது.
        </p>


        <div class="progress orange-progress">

          <span style="width:67%"></span>

        </div>


        <div class="report-score">

          <span>
            அபாய நிலை
          </span>

          <strong>
            67%
          </strong>

        </div>

      </div>



      <div class="report-card">

        <div class="report-top">

          <span class="success">
            ✓ நலமான நிலை
          </span>

          <small>
            2 நாட்களுக்கு முன்
          </small>

        </div>


        <div class="report-icon water">
          💧
        </div>


        <h3>
          நீர் தர ஆய்வு
        </h3>


        <p>
          நீர் தரக் குறியீடுகள்
          இயல்பான நிலையில் உள்ளன.
        </p>


        <div class="progress">

          <span style="width:88%"></span>

        </div>


        <div class="report-score">

          <span>
            தர மதிப்பெண்
          </span>

          <strong>
            88%
          </strong>

        </div>

      </div>

    </div>

  </section>



  <!-- ================================================
       ABOUT
  ================================================= -->

  <section
    class="about"
    id="about"
  >

    <div class="about-text">

      <small>
        பசுமை பறவை பற்றி
      </small>

      <h2>

        பசுமையான எதிர்காலத்திற்கான

        <span>
          தொழில்நுட்பம்.
        </span>

      </h2>


      <p>

        பசுமை பறவை என்பது செயற்கை நுண்ணறிவு,
        GPS, Drone மற்றும் சுற்றுச்சூழல் தரவுகளை
        பயன்படுத்தி இயற்கையை கண்காணிக்கும்
        அறிவார்ந்த தளமாகும்.

      </p>


      <div class="features">

        <div>
          ✓ AI அடிப்படையிலான கண்டறிதல்
        </div>

        <div>
          ✓ நேரடி சுற்றுச்சூழல் கண்காணிப்பு
        </div>

        <div>
          ✓ அபாய எச்சரிக்கை அமைப்பு
        </div>

        <div>
          ✓ அறிவார்ந்த அறிக்கைகள்
        </div>

      </div>

    </div>


    <div class="earth">
      🌍
    </div>

  </section>



  <!-- ================================================
       FOOTER
  ================================================= -->

  <footer>

    <div>

      <strong>
        🌿 பசுமை பறவை
      </strong>

      <span>
        சுற்றுச்சூழல் கண்காணிப்பு தளம்
      </span>

    </div>


    <p>
      © 2026 பசுமை பறவை • பசுமையான எதிர்காலத்திற்காக
    </p>

  </footer>

</div>

`;


// ======================================================
// MAP
// ======================================================

// Leaflet icon fix

const defaultIcon = L.icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",

  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",

  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",

  iconSize: [25, 41],

  iconAnchor: [12, 41],

  popupAnchor: [1, -34],

  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = defaultIcon;


// Create map

const mapElement =
  document.querySelector<HTMLDivElement>(
    "#liveMap"
  );


if (mapElement) {

  const map = L.map(
    mapElement,
    {
      zoomControl: true,
      scrollWheelZoom: true
    }
  );


  map.setView(
    [12.74, 77.82],
    8
  );


  L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      maxZoom: 19,

      attribution:
        "&copy; OpenStreetMap contributors"
    }
  ).addTo(map);


  // Chennai

  L.marker(
    [13.0827, 80.2707]
  )
    .addTo(map)
    .bindPopup(`
      <div class="popup">
        <strong>🌿 சென்னை</strong>
        <br>
        சுற்றுச்சூழல் கண்காணிப்பு
        <br>
        <b>நிலை: நலம்</b>
      </div>
    `);


  // Krishnagiri

  L.marker(
    [12.5186, 78.2137]
  )
    .addTo(map)
    .bindPopup(`
      <div class="popup">
        <strong>🌳 கிருஷ்ணகிரி</strong>
        <br>
        வனப்பகுதி கண்காணிப்பு
        <br>
        <b>நல மதிப்பெண்: 92%</b>
      </div>
    `);


  // Hosur

  L.marker(
    [12.7409, 77.8253]
  )
    .addTo(map)
    .bindPopup(`
      <div class="popup">
        <strong>🌱 ஓசூர்</strong>
        <br>
        நேரடி கண்காணிப்பு
        <br>
        <b>நல மதிப்பெண்: 94%</b>
      </div>
    `);


  // Bengaluru

  L.marker(
    [12.9716, 77.5946]
  )
    .addTo(map)
    .bindPopup(`
      <div class="popup">
        <strong>📍 பெங்களூரு</strong>
        <br>
        கண்காணிப்பு மையம்
        <br>
        <b>நிலை: செயலில்</b>
      </div>
    `);


  // Green monitoring zone

  L.circle(
    [12.7409, 77.8253],
    {
      radius: 12000,

      color: "#159447",

      fillColor: "#159447",

      fillOpacity: 0.12,

      weight: 2
    }
  )
    .addTo(map)
    .bindPopup(
      "🌿 சுற்றுச்சூழல் பாதுகாப்பு பகுதி"
    );


  // Fit all markers

  const locations = [
    [13.0827, 80.2707],
    [12.5186, 78.2137],
    [12.7409, 77.8253],
    [12.9716, 77.5946]
  ] as [number, number][];


  map.fitBounds(
    L.latLngBounds(locations),
    {
      padding: [25, 25]
    }
  );


  setTimeout(() => {
    map.invalidateSize();
  }, 500);


  // Location button

  const locationButton =
    document.querySelector<HTMLButtonElement>(
      "#locationButton"
    );


  locationButton?.addEventListener(
    "click",
    () => {

      if (!navigator.geolocation) {

        alert(
          "இந்த browser GPS-ஐ ஆதரிக்கவில்லை."
        );

        return;
      }


      locationButton.innerHTML =
        "⏳ இருப்பிடம் தேடுகிறது...";


      navigator.geolocation.getCurrentPosition(

        (position) => {

          const lat =
            position.coords.latitude;

          const lng =
            position.coords.longitude;


          map.setView(
            [lat, lng],
            15
          );


          L.marker(
            [lat, lng]
          )
            .addTo(map)
            .bindPopup(
              "📍 உங்கள் தற்போதைய இருப்பிடம்"
            )
            .openPopup();


          locationButton.innerHTML =
            "📍 என் இருப்பிடம்";

        },


        () => {

          alert(
            "உங்கள் இருப்பிடத்தை பெற முடியவில்லை."
          );


          locationButton.innerHTML =
            "📍 என் இருப்பிடம்";

        }

      );

    }

  );

}


// ======================================================
// NAVIGATION
// ======================================================

document
  .querySelector("#startMonitoring")
  ?.addEventListener(
    "click",
    () => {

      document
        .querySelector("#monitoring")
        ?.scrollIntoView({
          behavior: "smooth"
        });

    }
  );


document
  .querySelector("#viewReports")
  ?.addEventListener(
    "click",
    () => {

      document
        .querySelector("#reports")
        ?.scrollIntoView({
          behavior: "smooth"
        });

    }
  );


// ======================================================
// IMAGE UPLOAD
// ======================================================

const fileInput =
  document.querySelector<HTMLInputElement>(
    "#fileInput"
  );


const chooseImage =
  document.querySelector<HTMLButtonElement>(
    "#chooseImage"
  );


const uploadArea =
  document.querySelector<HTMLDivElement>(
    "#uploadArea"
  );


const preview =
  document.querySelector<HTMLDivElement>(
    "#preview"
  );


chooseImage?.addEventListener(
  "click",
  () => {

    fileInput?.click();

  }
);


fileInput?.addEventListener(
  "change",
  () => {

    const file =
      fileInput.files?.[0];


    if (!file) {
      return;
    }


    if (
      !file.type.startsWith(
        "image/"
      )
    ) {

      alert(
        "தயவுசெய்து படத்தை மட்டும் தேர்வு செய்யவும்."
      );

      return;
    }


    if (
      file.size >
      10 * 1024 * 1024
    ) {

      alert(
        "படத்தின் அளவு 10MB-க்கு குறைவாக இருக்க வேண்டும்."
      );

      return;
    }


    const reader =
      new FileReader();


    reader.onload = () => {

      if (!preview) {
        return;
      }


      preview.innerHTML = `

        <div class="preview-card">

          <img
            src="${reader.result}"
            alt="Preview"
          />


          <div class="preview-info">

            <strong>
              ${file.name}
            </strong>

            <span>
              படம் வெற்றிகரமாக பதிவேற்றப்பட்டது
            </span>


            <button
              class="analyze-button"
              id="analyzeButton"
            >
              🤖 AI மூலம் பகுப்பாய்வு செய்க
            </button>

          </div>

        </div>

      `;


      document
        .querySelector(
          "#analyzeButton"
        )
        ?.addEventListener(
          "click",
          analyzeImage
        );

    };


    reader.readAsDataURL(file);

  }
);


// ======================================================
// DRAG DROP
// ======================================================

uploadArea?.addEventListener(
  "dragover",
  (event) => {

    event.preventDefault();

    uploadArea.classList.add(
      "dragging"
    );

  }
);


uploadArea?.addEventListener(
  "dragleave",
  () => {

    uploadArea.classList.remove(
      "dragging"
    );

  }
);


uploadArea?.addEventListener(
  "drop",
  (event) => {

    event.preventDefault();

    uploadArea.classList.remove(
      "dragging"
    );


    const files =
      event.dataTransfer?.files;


    if (
      !files ||
      files.length === 0
    ) {
      return;
    }


    if (!fileInput) {
      return;
    }


    fileInput.files =
      files;


    fileInput.dispatchEvent(
      new Event("change")
    );

  }
);


// ======================================================
// AI DEMO
// ======================================================

function analyzeImage() {

  if (!preview) {
    return;
  }


  const button =
    document.querySelector<HTMLButtonElement>(
      "#analyzeButton"
    );


  if (button) {

    button.disabled = true;

    button.innerHTML =
      "⏳ பகுப்பாய்வு நடைபெறுகிறது...";

  }


  setTimeout(
    () => {

      preview.insertAdjacentHTML(
        "beforeend",
        `

          <div class="ai-result">

            <div class="result-icon">
              🌿
            </div>

            <div>

              <strong>
                AI பகுப்பாய்வு முடிந்தது
              </strong>

              <span>
                சுற்றுச்சூழல் நிலை: நலமானது
              </span>

            </div>

            <b>
              94%
            </b>

          </div>

        `
      );

    },
    1500
  );

}