// The puppies come from /puppies.json; see README.md for the fields.
// The litter page fills #puppies with every puppy. The home page fills #featured
// with the puppies that have a name (an entry with a "collar" field).
(function () {
  var list = document.getElementById("puppies");
  var featured = document.getElementById("featured");
  if (!list && !featured) return;
  var labels = { available: "Available", reserved: "Reserved", sold: "Sold" };
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  // Photo paths in puppies.json are written from the site root ("images/cocoa.jpg").
  function photoUrl(p) { return /^(https?:)?\//.test(p) ? p : "/" + p; }
  function card(p) {
    var st = labels[p.status] ? p.status : "available";
    var alt = p.name + (p.collar ? " (" + p.collar + ")" : "") + ", chocolate Labrador puppy";
    var details = [p.collar, p.sex, p.note].filter(Boolean).map(esc).join(" · ");
    return '<article class="card puppy ' + st + '">' +
      (p.photo ? '<div class="photo"><img src="' + esc(photoUrl(p.photo)) + '" alt="' + esc(alt) + '" loading="lazy"></div>' : "") +
      '<div class="body"><div class="row"><h3>' + esc(p.name) + '</h3><span class="pill ' + st + '">' + labels[st] + '</span></div>' +
      '<p>' + details + '</p></div></article>';
  }
  fetch("/puppies.json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) {
    var pups = (d && d.puppies) || [];
    if (list && pups.length) {
      document.getElementById("litter-note").textContent = "Each puppy with its sex and status. Send an inquiry to ask about one.";
      list.innerHTML = pups.map(card).join("");
    }
    if (featured) {
      var named = pups.filter(function (p) { return p.collar && p.status !== "sold"; });
      if (named.length) {
        featured.innerHTML = named.map(card).join("");
        featured.closest(".meet-pups").hidden = false;
      }
    }
  }).catch(function () {});
})();
