function searchReg(input) {
    var sbTLD = input.split('.').pop();
    var pCount = input.replace(/[^.]/g, "").length;
    var regURL = "https://namebase.io/search?q=";

    if (input == "") {
        alert("Nothing entered in the search bar.");
        return;
    }
    else if (input.length > 63) {
        alert("Name cannot be longer than 63 characters");
        return;
    }
    else if (pCount > 1) {
        alert("Only one period allowed. Do not include 'www.' in your search.");
        return;
    }
    else if (input.slice(0,1) == '.') {
        alert("Name cannot start with a period.");
    }
    else if (pCount == 1 && !(sbTLD == "dn" || sbTLD == "ur" || sbTLD == "rd")) {
        alert("Unsupported TLD. Try searching for a name ending in .dn, .ur, or .rd.");
        return;
    }
    else if (pCount == 0 && !(sbTLD == "dn" || sbTLD == "ur" || sbTLD == "rd") || (input == "dn" || input == "ur" || input == "rd")) {
        window.open(regURL + input + ".dn", '_blank').focus();
        return;
    }
    else {
        window.open(regURL + input, '_blank').focus();
        return;
    }
}
// Banner for unresolved HNS names (from hn.sb bridge)
(function () {
  const params = new URLSearchParams(window.location.search);
  const notFound = params.get("notfound");

  if (!notFound) return;

  // Clean the name for display
  const name = decodeURIComponent(notFound).replace(/\.$/, "");

  const banner = document.createElement("div");
  banner.id = "hns-notfound-banner";
  banner.innerHTML = `
    <div class="hns-banner-inner">
      <strong>Could not resolve</strong> 
      <code class="hns-name">${escapeHtml(name)}</code>, name not found. 
      Reasons: No DNS records, incorrect DNS/host setup, or does not exist.
      <button type="button" class="btn-close btn-close-white" aria-label="Close" onclick="this.closest('#hns-notfound-banner').remove()"></button>
    </div>
  `;

  // Insert at the very top of the body
  document.body.insertBefore(banner, document.body.firstChild);

  // Optional: strip the query param from the URL so a refresh doesn’t keep showing it
  // const cleanUrl = window.location.pathname + window.location.hash;
  // window.history.replaceState({}, "", cleanUrl);
})();

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
