/* ==========================================================================
   Apex Performance Auto Clinic - Core Application JS
   ========================================================================== */

// 1. Hotspots Configuration for 360° Car Views (Exterior)
// 36 frames total: 0 (Front), 9 (Right Side), 18 (Rear), 27 (Left Side)
const hotspotsConfig = {
  engine: {
    title: "Stage 3 Precision Engine Tuning",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`,
    description: "Our stage-engineered performance tuning modifications increase supercharger pressure, optimize valve lift times, and add cold-air carbon fiber intake manifolds to unlock massive gains.",
    specs: [
      { label: "Horsepower Increase", val: "+85 HP to +160 HP" },
      { label: "Software Config", val: "Apex Custom Dyno Map" },
      { label: "Fuel Requirement", val: "93 Octane / E85 Support" }
    ],
    targetFrame: 0 // Front view
  },
  mirrors: {
    title: "Carbon Fiber Aerodynamic Side Mirrors",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/><path d="M12 4v1m0 14v1m8-8h-1M4 12H3m15.364-6.364-.707.707M6.343 17.657l-.707.707m0-12.728.707.707m11.314 11.314-.707-.707"/></svg>`,
    description: "Autoclave dry-carbon shell side mirrors designed to split wind resistance. Features integrated sequential LED turn indicators and heating elements.",
    specs: [
      { label: "Shell Material", val: "Dry Carbon Fiber (Pre-preg)" },
      { label: "Indicators", val: "Dynamic Sequential LED" },
      { label: "Weight Savings", val: "-1.2 kg per pair" }
    ],
    targetFrame: 9 // Right side view
  },
  doorlock: {
    title: "Flush Comfort-Access Door Systems",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    description: "Flush-fitting aerodynamic door handles. Auto-deploys upon proximity, including a smart fingerprint lock cylinder and soft-close vacuum motors.",
    specs: [
      { label: "Handle Type", val: "Flush Retractable Electric" },
      { label: "Lock Cylinder", val: "Biometric & RFID Enabled" },
      { label: "Soft Close", val: "Soft-Close Vacuum Actuated" }
    ],
    targetFrame: 9 // Right side view
  },
  wheels_front: {
    title: "Track Suspension & Front Braking",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>`,
    description: "Fully-adjustable performance coilovers paired with front carbon-ceramic brake systems and bespoke forged alloy wheels for unmatched grip and cornering stability.",
    specs: [
      { label: "Front Calipers", val: "Brembo 6-Piston Monoblock" },
      { label: "Wheel Weight", val: "-4.2 kg Per Wheel (Forged)" },
      { label: "Suspension", val: "3-Way Adjustable Coilovers" }
    ],
    targetFrame: 9 // Right side view
  },
  wheels_rear: {
    title: "Track Suspension & Rear Braking",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>`,
    description: "Bespoke rear chassis stiffening, lightweight forged rear rims, and 4-piston calipers for rear balance and vehicle pitch control during hard deceleration.",
    specs: [
      { label: "Rear Calipers", val: "Brembo 4-Piston Monoblock" },
      { label: "Brake Rotors", val: "380mm Drilled Carbon-Ceramic" },
      { label: "Stabilizer Bars", val: "Adjustable Sway Bar Links" }
    ],
    targetFrame: 9 // Right side view
  },
  exhaust: {
    title: "Surgical Titanium Exhaust Array",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3ZM6 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3Z"/><path d="M9 12h6"/></svg>`,
    description: "Exhaust array hand-crafted from titanium. Features electronically-controlled exhaust bypass valves for sound modulation, and high-flow downpipes.",
    specs: [
      { label: "Exhaust Flow", val: "+45% CFM Flow Rate" },
      { label: "Weight Reduction", val: "-18.5 kg vs Stock" },
      { label: "Sound Level", val: "Valved Sport / Track Modes" }
    ],
    targetFrame: 18 // Rear view
  },
  detailing: {
    title: "9H Graphene Ceramic Coating",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    description: "Multilayer paint protection utilizing graphene nanostructures to shield against swirl marks, UV rays, road debris, and create an ultra-glossy mirror reflection.",
    specs: [
      { label: "Coating Durability", val: "9H Graphene Hardness" },
      { label: "Hydrophobicity", val: "Contact Angle > 115°" },
      { label: "Styling Kits", val: "Dry Carbon Aero Accents" }
    ],
    targetFrame: 9
  }
};

// 1.1 Hotspots Configuration for Cabin (Interior)
// Positioned precisely to match dashboard view (Unsplash photo-1617814076367-b759c7d7e738)
const interiorHotspotsConfig = {
  steering: {
    title: "Carbon Fiber F1-Style Steering Wheel",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M12 2v8M2 12h8M14 12h8"/></svg>`,
    description: "Hand-stitched Alcantara steering wheel with carbon fiber trims, integrated LED shift lights, and tactile magnetic paddle shifters for quick gear box response.",
    specs: [
      { label: "Material", val: "Dry Carbon Fiber & Alcantara" },
      { label: "Paddle Shifters", val: "Magnetic Carbon Fiber" },
      { label: "Tech Features", val: "LED Shift Indicators" }
    ],
    x: 34, // Centered steering wheel
    y: 57
  },
  lcd: {
    title: "Apex Command Center LCD Display",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
    description: "A centralized high-definition 14.9-inch curved LCD screen presenting live telemetry, real-time dyno graphs, lap times, and customizable traction profiles.",
    specs: [
      { label: "Screen Resolution", val: "4K Ultra-HD Curved Panel" },
      { label: "Telemetry", val: "Real-time G-Force & Boost Pressure" },
      { label: "OS", val: "Apex Performance HUD OS v4.1" }
    ],
    x: 61, // Center touchscreen display
    y: 52
  },
  speakers: {
    title: "Bespoke Kevlar Audio Arrays",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><circle cx="12" cy="14" r="4"/><line x1="12" y1="6" x2="12.01" y2="6"/></svg>`,
    description: "Symphonic audio engineering. Featuring custom-molded door speakers with yellow Kevlar cones, active noise cancellation, and a 1200W digital audio amplifier.",
    specs: [
      { label: "Total Output", val: "1200 Watts RMS" },
      { label: "Speakers", val: "14-Speaker Surround Sound" },
      { label: "Crossover", val: "Custom High-Fidelity Active DAC" }
    ],
    x: 6, // Left door speaker
    y: 63
  },
  seats: {
    title: "Apex Carbon Bucket Racing Seats",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5C2 10.79 3.5 12.54 5 14l7 7Z"/></svg>`,
    description: "Bespoke lightweight racing bucket seats constructed from carbon fiber, upholstered in micro-mesh breathing leather, providing extreme lateral support during track cornering.",
    specs: [
      { label: "Shell Material", val: "Autoclaved Carbon Fiber" },
      { label: "Weight Savings", val: "-14 kg Per Seat vs Stock" },
      { label: "Harness", val: "4-Point & 6-Point Harness Ready" }
    ],
    x: 82, // Passenger seat headrest/shoulder area
    y: 72
  }
};

// 2. State Variables
let viewMode = 'exterior'; // 'exterior' or 'interior'
let currentFrame = 0;
const totalFrames = 36; // Updated to 36 frames
const preloadedImages = [];
let isDragging = false;
let startX = 0;
const pixelsPerFrame = 10; // Swipe sensitivity scaled down for 36 frames
let isAnimatingRotation = false;
let activeHotspotKey = null;

// DOM Elements
const carImage = document.getElementById("carImage");
const carImageWrapper = document.querySelector(".car-image-wrapper");
const viewport360 = document.getElementById("viewport360");
const hotspotsContainer = document.getElementById("hotspotsContainer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const progressBar = document.getElementById("progressBar");
const rotationHandle = document.getElementById("rotationHandle");
const progressTrack = document.getElementById("progressTrack");
const loaderOverlay = document.getElementById("loaderOverlay");

// View Toggle Elements
const extToggleBtn = document.getElementById("extToggleBtn");
const intToggleBtn = document.getElementById("intToggleBtn");
const sliderControls = document.querySelector(".slider-controls");
const interactionHint = document.querySelector(".interaction-hint");

// Detail Panel Elements
const detailPanel = document.getElementById("detailPanel");
const panelIcon = document.getElementById("panelIcon");
const panelTitle = document.getElementById("panelTitle");
const panelDescription = document.getElementById("panelDescription");
const panelSpecs = document.getElementById("panelSpecs");

// 3. Preload Images
function preloadCarImages() {
  let loadedCount = 0;
  
  // Preload car interior
  const interiorImg = new Image();
  interiorImg.src = "assets/interior.png";
  
  for (let i = 0; i < totalFrames; i++) {
    const img = new Image();
    img.src = `assets/car/car_${i}.jpg`; // Preload jpg files
    img.onload = () => {
      loadedCount++;
      if (loadedCount === totalFrames) {
        // All images loaded successfully
        setTimeout(() => {
          loaderOverlay.style.opacity = 0;
          setTimeout(() => {
            loaderOverlay.style.display = "none";
          }, 500);
        }, 800);
      }
    };
    preloadedImages.push(img);
  }
}

// 3.5 Mathematically calculate coordinates to align hotspots with car features at any frame
function getExteriorHotspotCoords(key, frame) {
  // Engine (Hood) - visible when facing front (around frame 0)
  if (key === 'engine') {
    if (frame <= 4 || frame >= 32) {
      let x = (frame <= 4) ? (50 - frame * 3.5) : (50 + (36 - frame) * 3.5);
      return { x: x, y: 69 };
    }
  }
  
  // Side Mirrors - visible on side profiles
  else if (key === 'mirrors') {
    // Right side mirror
    if (frame >= 1 && frame <= 17) {
      let x = 28 + (frame - 1) * 0.5;
      let y = 53 + Math.abs(frame - 9) * 0.35;
      return { x: x, y: y };
    }
    // Left side mirror
    if (frame >= 19 && frame <= 35) {
      let x = 72 - (frame - 27) * 0.5;
      let y = 53 + Math.abs(frame - 27) * 0.35;
      return { x: x, y: y };
    }
  }
  
  // Door locks/handles - visible on flat side profiles
  else if (key === 'doorlock') {
    // Right side door handle
    if (frame >= 5 && frame <= 13) {
      let x = 53 - (frame - 9) * 2.25;
      return { x: x, y: 58 };
    }
    // Left side door handle
    if (frame >= 23 && frame <= 31) {
      let x = 47 + (frame - 27) * 2.25;
      return { x: x, y: 58 };
    }
  }
  
  // Front Wheels - visible on side profiles
  else if (key === 'wheels_front') {
    // Front right wheel
    if (frame >= 4 && frame <= 14) {
      let x = 76 + (frame - 9) * 1.2;
      return { x: x, y: 77 };
    }
    // Front left wheel
    if (frame >= 22 && frame <= 32) {
      let x = 24 + (frame - 27) * 1.2;
      return { x: x, y: 77 };
    }
  }
  
  // Rear Wheels - visible on side profiles
  else if (key === 'wheels_rear') {
    // Rear right wheel
    if (frame >= 4 && frame <= 14) {
      let x = 26 + (frame - 9) * 0.8;
      return { x: x, y: 77 };
    }
    // Rear left wheel
    if (frame >= 22 && frame <= 32) {
      let x = 74 + (frame - 27) * 0.8;
      return { x: x, y: 77 };
    }
  }
  
  // Detailing (Paint Coating) - visible on side doors
  else if (key === 'detailing') {
    if (frame >= 5 && frame <= 13) {
      let x = 48 - (frame - 9) * 1.5;
      return { x: x, y: 48 };
    }
    if (frame >= 23 && frame <= 31) {
      let x = 52 + (frame - 27) * 1.5;
      return { x: x, y: 48 };
    }
  }
  
  // Exhaust Array - visible when facing rear (around frame 18)
  else if (key === 'exhaust') {
    if (frame >= 14 && frame <= 22) {
      let x = 50 + (frame - 18) * 3.5;
      return { x: x, y: 79 };
    }
  }
  
  return null; // Hidden on other frames
}

// 4. Update Slider Frame
function updateFrame(frameIndex) {
  if (viewMode !== 'exterior') return;
  
  // Wrap index around 0 to 35
  currentFrame = (frameIndex % totalFrames + totalFrames) % totalFrames;
  
  // Update image source
  carImage.src = `assets/car/car_${currentFrame}.jpg`;
  
  // Update progress bar UI
  const progressPct = (currentFrame / (totalFrames - 1)) * 100;
  progressBar.style.width = `${progressPct}%`;
  rotationHandle.style.left = `${progressPct}%`;
  
  // Update hotspots position
  renderHotspots();
}

// 5. Render Hotspots
function renderHotspots() {
  // Clear previous hotspots
  hotspotsContainer.innerHTML = "";
  
  if (viewMode === 'exterior') {
    // Generate exterior hotspots dynamically based on math placement
    Object.keys(hotspotsConfig).forEach((key) => {
      const coords = getExteriorHotspotCoords(key, currentFrame);
      if (coords) {
        createHotspotElement(key, coords.x, coords.y);
      }
    });
  } else {
    // Interior view mode
    Object.keys(interiorHotspotsConfig).forEach((key) => {
      const config = interiorHotspotsConfig[key];
      createHotspotElement(key, config.x, config.y);
    });
  }
}

// Helper to construct hotspot nodes
function createHotspotElement(key, x, y) {
  const hotspotEl = document.createElement("div");
  hotspotEl.className = "hotspot";
  if (activeHotspotKey === key) {
    hotspotEl.classList.add("active");
  }
  hotspotEl.style.left = `${x}%`;
  hotspotEl.style.top = `${y}%`;
  
  hotspotEl.innerHTML = `
    <div class="hotspot-ring"></div>
    <div class="hotspot-dot"></div>
  `;
  
  // Click listener
  hotspotEl.addEventListener("click", (e) => {
    e.stopPropagation();
    selectHotspot(key);
  });
  
  hotspotsContainer.appendChild(hotspotEl);
}

// 6. Select and Display Hotspot Details
function selectHotspot(key) {
  activeHotspotKey = key;
  const config = viewMode === 'exterior' ? hotspotsConfig[key] : interiorHotspotsConfig[key];
  if (!config) return;
  
  // Update details panel
  panelIcon.innerHTML = config.icon;
  panelTitle.textContent = config.title;
  panelDescription.textContent = config.description;
  
  // Populate specifications list
  panelSpecs.innerHTML = "";
  config.specs.forEach(spec => {
    const specItem = document.createElement("div");
    specItem.className = "spec-item";
    specItem.innerHTML = `
      <span class="spec-label">${spec.label}</span>
      <span class="spec-val">${spec.val}</span>
    `;
    panelSpecs.appendChild(specItem);
  });
  
  // Re-render hotspots to update classes
  renderHotspots();
}

// 6.5 Set View Mode (Exterior vs Interior)
function setViewMode(mode) {
  if (viewMode === mode) return;
  viewMode = mode;
  
  if (viewMode === 'exterior') {
    extToggleBtn.classList.add("active");
    intToggleBtn.classList.remove("active");
    sliderControls.style.display = "flex";
    interactionHint.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
      Drag horizontally to spin the vehicle
    `;
    // Restore exterior car image
    if (carImageWrapper) {
      carImageWrapper.style.aspectRatio = "16/9";
    }
    updateFrame(currentFrame);
    selectHotspot("engine");
  } else {
    intToggleBtn.classList.add("active");
    extToggleBtn.classList.remove("active");
    sliderControls.style.display = "none";
    interactionHint.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m10 15 5-3-5-3v6Z"/></svg>
      Explore the premium cockpit layout & telemetry
    `;
    // Set interior image
    if (carImageWrapper) {
      carImageWrapper.style.aspectRatio = "1600/2277";
    }
    carImage.src = "assets/interior.png";
    selectHotspot("steering");
  }
}

// 7. Shortest Path Spin Animation to Target Frame
function spinToTargetFrame(targetFrame, callback) {
  if (isAnimatingRotation || viewMode !== 'exterior') {
    if (callback) callback();
    return;
  }
  isAnimatingRotation = true;
  
  const step = () => {
    if (currentFrame === targetFrame) {
      isAnimatingRotation = false;
      if (callback) callback();
      return;
    }
    
    // Calculate shortest direction
    let diff = targetFrame - currentFrame;
    if (diff > totalFrames / 2) diff -= totalFrames;
    if (diff < -totalFrames / 2) diff += totalFrames;
    
    if (diff > 0) {
      updateFrame(currentFrame + 1);
    } else {
      updateFrame(currentFrame - 1);
    }
    
    setTimeout(() => {
      requestAnimationFrame(step);
    }, 60); // Faster step delay suited for 36 frames
  };
  
  requestAnimationFrame(step);
}

// 8. Event Listeners for 360° Drag & Controls
// Drag / Swipe mouse down
viewport360.addEventListener("mousedown", (e) => {
  if (viewMode !== 'exterior') return;
  isDragging = true;
  startX = e.clientX;
});

window.addEventListener("mousemove", (e) => {
  if (!isDragging || isAnimatingRotation || viewMode !== 'exterior') return;
  
  const diffX = e.clientX - startX;
  if (Math.abs(diffX) > pixelsPerFrame) {
    const frameShift = -Math.sign(diffX);
    updateFrame(currentFrame + frameShift);
    startX = e.clientX; // Reset baseline
  }
});

window.addEventListener("mouseup", () => {
  isDragging = false;
});

// Drag Touch events for mobile
viewport360.addEventListener("touchstart", (e) => {
  if (viewMode !== 'exterior') return;
  isDragging = true;
  startX = e.touches[0].clientX;
}, { passive: true });

window.addEventListener("touchmove", (e) => {
  if (!isDragging || isAnimatingRotation || viewMode !== 'exterior') return;
  
  const diffX = e.touches[0].clientX - startX;
  if (Math.abs(diffX) > pixelsPerFrame) {
    const frameShift = -Math.sign(diffX);
    updateFrame(currentFrame + frameShift);
    startX = e.touches[0].clientX;
  }
}, { passive: true });

window.addEventListener("touchend", () => {
  isDragging = false;
});

// Nav Buttons
prevBtn.addEventListener("click", () => {
  if (isAnimatingRotation || viewMode !== 'exterior') return;
  updateFrame(currentFrame - 1);
});

nextBtn.addEventListener("click", () => {
  if (isAnimatingRotation || viewMode !== 'exterior') return;
  updateFrame(currentFrame + 1);
});

// Keyboard Arrows
window.addEventListener("keydown", (e) => {
  if (viewMode !== 'exterior') return;
  if (e.key === "ArrowLeft") {
    updateFrame(currentFrame - 1);
  } else if (e.key === "ArrowRight") {
    updateFrame(currentFrame + 1);
  }
});

// Click Progress Track to jump
progressTrack.addEventListener("click", (e) => {
  if (isAnimatingRotation || viewMode !== 'exterior') return;
  const rect = progressTrack.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const pct = clickX / rect.width;
  const targetFrameIndex = Math.round(pct * (totalFrames - 1));
  spinToTargetFrame(targetFrameIndex);
});

// Bind View Mode Toggle Clicks
extToggleBtn.addEventListener("click", () => setViewMode('exterior'));
intToggleBtn.addEventListener("click", () => setViewMode('interior'));

// 9. Services Card Click - Auto spin and show
const serviceCards = document.querySelectorAll(".service-card");
serviceCards.forEach(card => {
  card.addEventListener("click", () => {
    const hotspotKey = card.getAttribute("data-hotspot");
    
    // Smooth scroll to studio viewer
    document.getElementById("studio").scrollIntoView({ behavior: "smooth" });
    
    // Switch to exterior if currently in interior mode
    if (viewMode !== 'exterior') {
      setViewMode('exterior');
    }
    
    const targetFrame = hotspotsConfig[hotspotKey].targetFrame;
    // Spin car and select details
    spinToTargetFrame(targetFrame, () => {
      selectHotspot(hotspotKey);
    });
  });
});

// 10. Before / After Paint Correction Slider
const beforeAfterContainer = document.querySelector(".comparison-slider-container");
const afterImageWrapper = document.getElementById("afterImageWrapper");
const sliderHandle = document.getElementById("sliderHandle");
let isDraggingSlider = false;

function updateSliderPosition(clientX) {
  const rect = beforeAfterContainer.getBoundingClientRect();
  let relativeX = clientX - rect.left;
  
  // Constrain to container boundaries
  if (relativeX < 0) relativeX = 0;
  if (relativeX > rect.width) relativeX = rect.width;
  
  const pct = (relativeX / rect.width) * 100;
  
  // Set clip path and handle left position
  afterImageWrapper.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
  sliderHandle.style.left = `${pct}%`;
}

// Mouse events
sliderHandle.addEventListener("mousedown", (e) => {
  isDraggingSlider = true;
  e.preventDefault();
});

beforeAfterContainer.addEventListener("mousemove", (e) => {
  if (!isDraggingSlider) return;
  updateSliderPosition(e.clientX);
});

window.addEventListener("mouseup", () => {
  isDraggingSlider = false;
});

// Touch events for mobile
sliderHandle.addEventListener("touchstart", (e) => {
  isDraggingSlider = true;
}, { passive: true });

beforeAfterContainer.addEventListener("touchmove", (e) => {
  if (!isDraggingSlider) return;
  updateSliderPosition(e.touches[0].clientX);
}, { passive: true });

window.addEventListener("touchend", () => {
  isDraggingSlider = false;
});

// 11. Cost Estimator Pricing & Performance Calculator
const estimatorForm = document.getElementById("estimatorForm");
const carClassSelect = document.getElementById("carClass");
const upgradeCheckboxes = document.querySelectorAll(".upgrade-checkbox");
const totalAmountEl = document.getElementById("totalAmount");
const totalPowerEl = document.getElementById("totalPower");
const totalTimeEl = document.getElementById("totalTime");

let countAnimationId = null;

function animateNumber(element, start, end, duration, prefix = "", suffix = "") {
  let startTime = null;
  
  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    
    // Add thousands separators for pricing
    const formattedVal = value.toLocaleString();
    element.textContent = `${prefix}${formattedVal}${suffix}`;
    
    if (progress < 1) {
      countAnimationId = requestAnimationFrame(step);
    }
  }
  
  cancelAnimationFrame(countAnimationId);
  countAnimationId = requestAnimationFrame(step);
}

function calculateQuote() {
  let basePrice = 0;
  let addedPower = 0;
  let requiredDays = 0;
  
  // Calculate checked upgrades
  upgradeCheckboxes.forEach(cb => {
    if (cb.checked) {
      basePrice += parseFloat(cb.getAttribute("data-price"));
      addedPower += parseInt(cb.getAttribute("data-power"));
      requiredDays = Math.max(requiredDays, parseInt(cb.getAttribute("data-time"))); // Take the maximum duration required rather than summing
    }
  });
  
  // Apply vehicle multiplier
  const selectedOption = carClassSelect.options[carClassSelect.selectedIndex];
  const multiplier = parseFloat(selectedOption.getAttribute("data-multiplier"));
  
  const finalPrice = Math.round(basePrice * multiplier);
  
  // Animate numbers
  const currentPrice = parseInt(totalAmountEl.textContent.replace(/[^0-9]/g, '')) || 0;
  const currentPower = parseInt(totalPowerEl.textContent.replace(/[^0-9]/g, '')) || 0;
  const currentTime = parseInt(totalTimeEl.textContent.replace(/[^0-9]/g, '')) || 0;
  
  animateNumber(totalAmountEl, currentPrice, finalPrice, 400, "$");
  animateNumber(totalPowerEl, currentPower, addedPower, 400, "+", " HP");
  animateNumber(totalTimeEl, currentTime, requiredDays, 400, "", " Days");
}

// Add event listeners to input elements
carClassSelect.addEventListener("change", calculateQuote);
upgradeCheckboxes.forEach(cb => {
  cb.addEventListener("change", calculateQuote);
});

// Set booking date input constraint (Minimum 2 days from today)
const bookingDateInput = document.getElementById("bookingDate");
const today = new Date();
today.setDate(today.getDate() + 2);
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2, '0');
const dd = String(today.getDate()).padStart(2, '0');
bookingDateInput.min = `${yyyy}-${mm}-${dd}`;
bookingDateInput.value = `${yyyy}-${mm}-${dd}`;

// 12. Booking Modal Logic
const bookingModal = document.getElementById("bookingModal");
const bookBtn = document.getElementById("bookBtn");
const modalClose = document.getElementById("modalClose");
const modalOk = document.getElementById("modalOk");

const summaryBuild = document.getElementById("summaryBuild");
const summaryPrice = document.getElementById("summaryPrice");
const summaryDate = document.getElementById("summaryDate");

estimatorForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  // Compile summary of build
  const selectedUpgrades = [];
  upgradeCheckboxes.forEach(cb => {
    if (cb.checked) {
      selectedUpgrades.push(cb.closest(".upgrade-checkbox-label").querySelector(".upgrade-name").textContent);
    }
  });
  
  if (selectedUpgrades.length === 0) {
    alert("Please select at least one upgrade package to schedule a slot.");
    return;
  }
  
  summaryBuild.textContent = selectedUpgrades.join(" + ");
  summaryPrice.textContent = totalAmountEl.textContent;
  summaryDate.textContent = bookingDateInput.value;
  
  // Open modal
  bookingModal.classList.add("show");
});

function closeModal() {
  bookingModal.classList.remove("show");
  // Reset form
  estimatorForm.reset();
  upgradeCheckboxes.forEach(cb => cb.checked = false);
  calculateQuote();
}

modalClose.addEventListener("click", closeModal);
modalOk.addEventListener("click", closeModal);
bookingModal.addEventListener("click", (e) => {
  if (e.target === bookingModal) closeModal();
});

// 13. Mobile Menu Toggle
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close mobile menu on nav link click
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// 14. Initialization
window.addEventListener("DOMContentLoaded", () => {
  preloadCarImages();
  if (carImageWrapper) {
    carImageWrapper.style.aspectRatio = "16/9";
  }
  updateFrame(0);
  selectHotspot("engine");
  calculateQuote();
});
