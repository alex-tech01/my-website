<script>
    export let phone = "+254700000000"; // Replace with your real WhatsApp number
    export let message = "Hello Okebe Constructors! I'm interested in your construction services.";
  
    let hovered = false;
  </script>
  
  <a
    href={"https://wa.me/" + phone.replace(/\D/g, "") + "?text=" + encodeURIComponent(message)}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    class="whatsapp-button"
    on:mouseover={() => (hovered = true)}
    on:mouseout={() => (hovered = false)}
    on:focus={() => (hovered = true)}
    on:blur={() => (hovered = false)}
  >
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
      <path d="M13.601 2.326A7.867 7.867 0 0 0 8.004.001C3.582 0 .02 3.563.02 7.982c0 1.41.367 2.782 1.063 3.992L0 16l4.135-1.078A7.96 7.96 0 0 0 8.004 15.97h.004c4.42 0 7.982-3.563 7.982-7.982a7.933 7.933 0 0 0-2.389-5.662zM8.008 14.516a6.516 6.516 0 0 1-3.316-.9l-.237-.141-2.453.639.655-2.389-.156-.246a6.514 6.514 0 0 1-.996-3.45c0-3.596 2.925-6.521 6.523-6.521a6.49 6.49 0 0 1 4.617 1.914 6.5 6.5 0 0 1 1.91 4.611c-.002 3.598-2.927 6.523-6.547 6.523z"/>
      <path d="M11.604 9.923c-.197-.098-1.165-.574-1.346-.64-.18-.066-.312-.098-.444.098s-.51.64-.625.774-.23.148-.426.049a5.36 5.36 0 0 1-1.579-.97 5.94 5.94 0 0 1-1.11-1.367c-.117-.195-.012-.3.086-.398.089-.089.195-.23.293-.344.098-.115.131-.197.197-.328.066-.131.033-.246-.016-.344-.049-.098-.444-1.066-.609-1.46-.16-.383-.32-.331-.444-.337h-.379c-.131 0-.344.049-.524.246s-.688.672-.688 1.64c0 .967.705 1.902.804 2.034.098.131 1.39 2.125 3.37 2.977.471.203.839.324 1.125.414.471.15.9.129 1.238.078.379-.059 1.165-.477 1.33-.936.164-.459.164-.852.115-.936-.049-.082-.18-.131-.377-.23z"/>
    </svg>
  </a>
  
  <style>
    .whatsapp-button {
      position: fixed;
      bottom: 24px;
      right: 24px;
      background-color: #25D366;
      color: white;
      border-radius: 50%;
      width: 60px;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28px;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
      z-index: 9999;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
  
    .whatsapp-button:hover,
    .whatsapp-button:focus {
      transform: scale(1.1);
      box-shadow: 0 6px 12px rgba(0, 0, 0, 0.25);
    }
  </style>
  