const form = document.getElementById("checker-form");
const memoryLabel = document.getElementById("memory-label");
const memoryHint = document.getElementById("memory-hint");
const memoryError = document.getElementById("memory-error");
const result = document.getElementById("result");

// Label text per computer type
const fieldText = {
  "mac": {
    label: "How much total memory does it have?",
    hint: "Apple menu > About This Mac > Memory."
  },
  "windows-gpu": {
    label: "How much VRAM does your GPU have?",
    hint: "Task Manager > Performance > GPU > Dedicated GPU memory."
  },
  "windows-cpu": {
    label: "How much system RAM does it have?",
    hint: "Settings > System > About > Installed RAM."
  }
};

// Picture per computer type
const deviceImage = document.getElementById("device-image");
const deviceCaption = document.getElementById("device-caption");
const devicePictures = {
  "mac": {
    src: "images/device-mac.png",
    alt: "A MacBook laptop",
    caption: "Apple Silicon Mac: one shared memory pool for the CPU and GPU.",
    credit: "PNGimg",
    link: "https://pngimg.com/image/48860"
  },
  "windows-gpu": {
    src: "images/device-windows-gpu.jpg",
    alt: "An NVIDIA GeForce RTX graphics card installed in a desktop PC",
    caption: "Windows + GPU: the graphics card has its own memory, called VRAM.",
    credit: "Gizmodo",
    link: "https://gizmodo.com/how-to-tell-what-gpu-you-have-amd-nvidia-intel-1851378333"
  },
  "windows-cpu": {
    src: "images/device-windows.png",
    alt: "A Microsoft Surface Windows laptop",
    caption: "Windows, no GPU: the model runs on the CPU using system RAM.",
    credit: "Microsoft",
    link: "https://www.microsoft.com/en-gb/surface/devices/surface-laptop"
  }
};
const deviceCredit = document.getElementById("device-credit");

function getComputerType() {
  return form.querySelector('input[name="computer-type"]:checked').value;
}

// Picked memory in GB, or null
function getMemory() {
  const picked = form.querySelector('input[name="memory"]:checked');
  if (picked) {
    return Number(picked.value);
  } else {
    return null;
  }
}

form.addEventListener("change", function (event) {
  if (event.target.name === "computer-type") {
    const text = fieldText[event.target.value];
    memoryLabel.textContent = text.label;
    memoryHint.textContent = text.hint;

    const picture = devicePictures[event.target.value];
    deviceImage.src = picture.src;
    deviceImage.alt = picture.alt;
    deviceCaption.textContent = picture.caption;
    deviceCredit.textContent = picture.credit;
    deviceCredit.href = picture.link;
  }
});

// Usable memory
function getUsableMemory(type, memory) {
  if (type === "mac") {
    return memory * 0.7;
  } else if (type === "windows-gpu") {
    return memory;
  } else {
    return memory / 2;
  }
}

// Largest model that fits
function getRecommendation(usable) {
  // 70B at 4-bit is ~43 GB; a 64 GB Mac has 44.8 usable
  if (usable >= 44) {
    return "up to 70B";
  } else if (usable >= 24) {
    return "up to 27-32B";
  } else if (usable >= 12) {
    return "up to 12-14B";
  } else if (usable >= 6) {
    return "up to 8B";
  } else if (usable >= 3) {
    return "3-4B";
  } else {
    return "1B";
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const memory = getMemory();

  if (memory === null) {
    memoryError.textContent = "Please pick a memory size.";
    memoryError.hidden = false;
    form.querySelector('input[name="memory"]').focus();
    result.textContent = "";
    return;
  }
  memoryError.hidden = true;

  const type = getComputerType();
  const usable = getUsableMemory(type, memory);
  const recommendation = getRecommendation(usable);

  let message = "About " + usable.toFixed(1) + " GB is usable for a model. " +
    "We recommend models " + recommendation + ".";

  if (type === "windows-cpu") {
    message += " Without a GPU the model runs on your CPU, so expect slow responses. " +
      "Training a model isn't practical on this computer.";
  }

  const note = "This is an estimate. The usable-memory rules are simplified for teaching. " +
    "Real available memory also depends on your operating system, other open apps, " +
    "the model's format, the context length, and the software running the model.";

  result.innerHTML = "";
  const messageP = document.createElement("p");
  messageP.textContent = message;
  const noteP = document.createElement("p");
  noteP.className = "result-note";
  noteP.textContent = note;
  result.append(messageP, noteP);
});
