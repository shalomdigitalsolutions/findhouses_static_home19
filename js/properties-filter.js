/**
 * FindHouses India — Frontend Property Search, Filtering & Dynamic Details
 */
(function (window, document) {
  "use strict";

  function getParam(name) {
    var params = new URLSearchParams(window.location.search);
    return params.get(name) || "";
  }

  function formatINR(amount, status) {
    if (status === "Rent") {
      return "₹" + Number(amount).toLocaleString("en-IN") + " / mo";
    }
    if (amount >= 10000000) {
      return "₹" + (amount / 10000000).toFixed(2) + " Crore";
    }
    return "₹" + Number(amount).toLocaleString("en-IN");
  }

  /* -----------------------------------------------------------
   * 1. Homepage Hero Search Bar -> properties-grid-1.html
   * ----------------------------------------------------------- */
  function initHomeSearch() {
    var form = document.getElementById("fh-home-search");
    if (!form) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = new URLSearchParams();
      var kw = (document.getElementById("fh-home-keyword") || {}).value || "";
      var city = (document.getElementById("fh-home-city") || {}).value || "";
      var type = (document.getElementById("fh-home-type") || {}).value || "";
      var status = (document.getElementById("fh-home-status") || {}).value || "";
      var minP = (document.getElementById("fh-home-minprice") || {}).value || "";
      var maxP = (document.getElementById("fh-home-maxprice") || {}).value || "";

      if (kw.trim()) q.set("q", kw.trim());
      if (city) q.set("city", city);
      if (type) q.set("type", type);
      if (status) q.set("status", status);
      if (minP) q.set("minPrice", minP);
      if (maxP) q.set("maxPrice", maxP);

      window.location.href = "properties-grid-1.html" + (q.toString() ? "?" + q.toString() : "");
    });
  }

  /* -----------------------------------------------------------
   * 2. Properties Listing Page (properties-grid-1.html)
   * ----------------------------------------------------------- */
  function initListingsPage() {
    var grid = document.getElementById("fh-properties-grid");
    if (!grid || !window.FH_PROPERTIES) return;

    var elKeyword = document.getElementById("filter-keyword");
    var elCity = document.getElementById("filter-city");
    var elType = document.getElementById("filter-type");
    var elStatus = document.getElementById("filter-status");
    var elBeds = document.getElementById("filter-beds");
    var elMinSize = document.getElementById("filter-minsize");
    var elMinPrice = document.getElementById("filter-minprice");
    var elMaxPrice = document.getElementById("filter-maxprice");
    var elSort = document.getElementById("filter-sort");
    var elCount = document.getElementById("fh-results-count");
    var elClear = document.getElementById("fh-clear-filters");
    var elForm = document.getElementById("fh-filter-form");

    // Pre-fill from URL query parameters
    if (elKeyword && getParam("q")) elKeyword.value = getParam("q");
    if (elCity && getParam("city")) elCity.value = getParam("city");
    if (elType && getParam("type")) elType.value = getParam("type");
    if (elStatus && getParam("status")) elStatus.value = getParam("status");
    if (elMinPrice && getParam("minPrice")) elMinPrice.value = getParam("minPrice");
    if (elMaxPrice && getParam("maxPrice")) elMaxPrice.value = getParam("maxPrice");

    function syncNiceSelect(el) {
      if (el && el.tagName === "SELECT" && window.jQuery && window.jQuery.fn && window.jQuery.fn.niceSelect) {
        window.jQuery(el).niceSelect("update");
      }
    }
    [elCity, elType, elStatus, elBeds, elMinSize, elMinPrice, elMaxPrice, elSort].forEach(syncNiceSelect);

    function renderCards(list) {
      if (elCount) {
        elCount.textContent = list.length + (list.length === 1 ? " Sample Property Found" : " Sample Properties Found");
      }

      if (!list.length) {
        grid.innerHTML =
          '<div class="col-12"><div class="p-5 text-center bg-light rounded border">' +
          '<h4 class="mb-2">No matching properties found</h4>' +
          '<p class="mb-3">Try widening your ₹ price range or clearing filters to explore all 20 sample Indian properties.</p>' +
          '<button type="button" class="btn btn-primary" id="fh-empty-reset">Clear All Filters</button>' +
          "</div></div>";
        var emptyReset = document.getElementById("fh-empty-reset");
        if (emptyReset) emptyReset.addEventListener("click", resetFilters);
        return;
      }

      var html = list
        .map(function (p) {
          var badgeClass = p.status === "Rent" ? "rent" : "sale";
          var statusLabel = p.status === "Rent" ? "For Rent" : "For Sale";
          var bedsText = p.bedrooms > 0 ? p.bedrooms + " Beds" : p.category;
          var bathsText = p.bathrooms > 0 ? p.bathrooms + " Baths" : "Clear Title";
          return (
            '<div class="item col-lg-6 col-md-6 col-xs-12">' +
            '<div class="project-single">' +
            '<div class="project-inner project-head">' +
            '<div class="homes">' +
            '<a class="homes-img" href="single-property-1.html?id=' + encodeURIComponent(p.id) + '">' +
            (p.featured ? '<div class="homes-tag button alt featured">Featured</div>' : "") +
            '<div class="homes-tag button alt ' + badgeClass + '">' + statusLabel + "</div>" +
            '<div class="homes-price">' + p.priceDisplay + "</div>" +
            '<img alt="' + p.title + " in " + p.location + '" class="img-responsive" loading="lazy" src="' + p.image + '"/>' +
            "</a>" +
            "</div>" +
            '<div class="button-effect">' +
            '<a aria-label="View property details" class="btn" href="single-property-1.html?id=' + encodeURIComponent(p.id) + '"><i class="fa fa-link"></i></a>' +
            '<a aria-label="Enquire about property" class="btn" href="contact-us.html?property=' + encodeURIComponent(p.title) + '"><i class="fa fa-envelope"></i></a>' +
            "</div>" +
            "</div>" +
            '<div class="homes-content">' +
            '<h3><a href="single-property-1.html?id=' + encodeURIComponent(p.id) + '">' + p.title + "</a></h3>" +
            '<p class="homes-address mb-3"><a href="single-property-1.html?id=' + encodeURIComponent(p.id) + '"><i class="fa fa-map-marker"></i><span>' + p.location + "</span></a></p>" +
            '<ul class="homes-list clearfix pb-3">' +
            '<li class="the-icons"><i aria-hidden="true" class="fa fa-bed mr-2"></i><span>' + bedsText + "</span></li>" +
            '<li class="the-icons"><i aria-hidden="true" class="fa fa-bath mr-2"></i><span>' + bathsText + "</span></li>" +
            '<li class="the-icons"><i aria-hidden="true" class="fa fa-expand mr-2"></i><span>' + p.areaDisplay + "</span></li>" +
            '<li class="the-icons"><i aria-hidden="true" class="fa fa-tag mr-2"></i><span>' + p.category.split(" ")[0] + "</span></li>" +
            "</ul>" +
            '<div class="footer">' +
            '<a href="agent-details.html?agent=' + encodeURIComponent(p.agentId) + '"><img alt="' + p.agentName + '" class="mr-2" loading="lazy" src="' + p.agentAvatar + '"/> ' + p.agentName + "</a>" +
            "<span>" + p.posted + "</span>" +
            "</div>" +
            "</div>" +
            "</div>" +
            "</div>"
          );
        })
        .join("");

      grid.innerHTML = html;
    }

    function applyFilters() {
      var kw = (elKeyword ? elKeyword.value : "").trim().toLowerCase();
      var city = elCity ? elCity.value : "";
      var type = elType ? elType.value : "";
      var status = elStatus ? elStatus.value : "";
      var beds = elBeds && elBeds.value ? parseInt(elBeds.value, 10) : 0;
      var minSize = elMinSize && elMinSize.value ? parseInt(elMinSize.value, 10) : 0;
      var minPrice = elMinPrice && elMinPrice.value ? parseInt(elMinPrice.value, 10) : 0;
      var maxPrice = elMaxPrice && elMaxPrice.value ? parseInt(elMaxPrice.value, 10) : 0;
      var sortBy = elSort ? elSort.value : "default";

      var filtered = window.FH_PROPERTIES.filter(function (p) {
        if (kw) {
          var haystack = (p.title + " " + p.locality + " " + p.city + " " + p.state + " " + p.category).toLowerCase();
          if (haystack.indexOf(kw) === -1) return false;
        }
        if (city && p.city !== city) return false;
        if (type && p.category !== type) return false;
        if (status && p.status !== status) return false;
        if (beds > 0 && p.bedrooms < beds) return false;
        if (minSize > 0 && p.areaValue < minSize) return false;
        if (minPrice > 0 && p.price < minPrice) return false;
        if (maxPrice > 0 && p.price > maxPrice) return false;
        return true;
      });

      if (sortBy === "price-asc") {
        filtered.sort(function (a, b) { return a.price - b.price; });
      } else if (sortBy === "price-desc") {
        filtered.sort(function (a, b) { return b.price - a.price; });
      } else if (sortBy === "area-desc") {
        filtered.sort(function (a, b) { return b.areaValue - a.areaValue; });
      }

      renderCards(filtered);
    }

    function resetFilters() {
      if (elKeyword) elKeyword.value = "";
      if (elCity) elCity.value = "";
      if (elType) elType.value = "";
      if (elStatus) elStatus.value = "";
      if (elBeds) elBeds.value = "";
      if (elMinSize) elMinSize.value = "";
      if (elMinPrice) elMinPrice.value = "";
      if (elMaxPrice) elMaxPrice.value = "";
      if (elSort) elSort.value = "default";
      if (window.history && window.history.replaceState) {
        window.history.replaceState({}, document.title, window.location.pathname);
      }
      [elCity, elType, elStatus, elBeds, elMinSize, elMinPrice, elMaxPrice, elSort].forEach(syncNiceSelect);
      applyFilters();
    }

    [elKeyword, elCity, elType, elStatus, elBeds, elMinSize, elMinPrice, elMaxPrice, elSort].forEach(function (el) {
      if (!el) return;
      if (el.tagName === "SELECT" && window.jQuery) {
        window.jQuery(el).on("change", applyFilters);
      } else {
        el.addEventListener(el.tagName === "INPUT" ? "input" : "change", applyFilters);
      }
    });

    if (elForm) {
      elForm.addEventListener("submit", function (e) {
        e.preventDefault();
        applyFilters();
      });
    }

    if (elClear) {
      elClear.addEventListener("click", resetFilters);
    }

    applyFilters();
  }

  /* -----------------------------------------------------------
   * 3. Dynamic Property Details Page (single-property-1.html?id=)
   * ----------------------------------------------------------- */
  function initSinglePropertyPage() {
    var titleEl = document.getElementById("fh-prop-title");
    if (!titleEl || !window.FH_PROPERTIES) return;

    var pid = getParam("id") || "prop-1";
    var prop =
      window.FH_PROPERTIES.filter(function (p) { return p.id === pid; })[0] ||
      window.FH_PROPERTIES[0];

    document.title = prop.title + " | FindHouses India";
    titleEl.innerHTML =
      prop.title +
      ' <span class="mrg-l-5 category-tag">' +
      (prop.status === "Rent" ? "For Rent" : "For Sale") +
      "</span>";

    var locEl = document.getElementById("fh-prop-location");
    if (locEl) locEl.innerHTML = '<i class="fa fa-map-marker pr-2 ti-location-pin mrg-r-5"></i>' + prop.location;

    var priceEl = document.getElementById("fh-prop-price");
    if (priceEl) priceEl.textContent = prop.priceDisplay;

    var rateEl = document.getElementById("fh-prop-rate");
    if (rateEl) rateEl.textContent = prop.perUnit;

    var descEl = document.getElementById("fh-prop-desc");
    if (descEl) descEl.textContent = prop.description;

    // Gallery
    var inner = document.getElementById("fh-gallery-inner");
    var thumbs = document.getElementById("fh-gallery-thumbs");
    if (inner && thumbs && prop.gallery && prop.gallery.length) {
      inner.innerHTML = prop.gallery
        .map(function (img, idx) {
          return (
            '<div class="' + (idx === 0 ? "active " : "") + 'item carousel-item" data-slide-number="' + idx + '">' +
            '<img alt="' + prop.title + " view " + (idx + 1) + '" class="img-fluid" src="' + img + '"/>' +
            "</div>"
          );
        })
        .join("") +
        '<a class="carousel-control left" data-slide="prev" href="#listingDetailsSlider"><i class="fa fa-angle-left"></i></a>' +
        '<a class="carousel-control right" data-slide="next" href="#listingDetailsSlider"><i class="fa fa-angle-right"></i></a>';

      thumbs.innerHTML = prop.gallery
        .map(function (img, idx) {
          return (
            '<li class="list-inline-item' + (idx === 0 ? " active" : "") + '">' +
            '<a class="' + (idx === 0 ? "selected" : "") + '" data-slide-to="' + idx + '" data-target="#listingDetailsSlider">' +
            '<img alt="' + prop.title + ' thumbnail" class="img-fluid" src="' + img + '"/>' +
            "</a></li>"
          );
        })
        .join("");
    }

    // Details list
    var detailsEl = document.getElementById("fh-prop-specs");
    if (detailsEl) {
      detailsEl.innerHTML =
        '<li><span class="font-weight-bold mr-1">Property ID:</span><span class="det">' + prop.id.toUpperCase() + "</span></li>" +
        '<li><span class="font-weight-bold mr-1">Property Type:</span><span class="det">' + prop.category + "</span></li>" +
        '<li><span class="font-weight-bold mr-1">Status:</span><span class="det">' + (prop.status === "Rent" ? "For Rent" : "For Sale") + "</span></li>" +
        '<li><span class="font-weight-bold mr-1">Price:</span><span class="det">' + prop.priceDisplay + "</span></li>" +
        '<li><span class="font-weight-bold mr-1">Area:</span><span class="det">' + prop.areaDisplay + "</span></li>" +
        '<li><span class="font-weight-bold mr-1">Bedrooms:</span><span class="det">' + (prop.bedrooms || "N/A") + "</span></li>" +
        '<li><span class="font-weight-bold mr-1">Bathrooms:</span><span class="det">' + (prop.bathrooms || "N/A") + "</span></li>" +
        '<li><span class="font-weight-bold mr-1">Parking Slots:</span><span class="det">' + (prop.garages || "Open") + "</span></li>" +
        '<li><span class="font-weight-bold mr-1">City:</span><span class="det">' + prop.city + ", " + prop.state + "</span></li>";
    }

    // Amenities
    var amenEl = document.getElementById("fh-prop-amenities");
    if (amenEl) {
      amenEl.innerHTML = prop.amenities
        .map(function (a) {
          return '<li><i aria-hidden="true" class="fa fa-check-square"></i><span>' + a + "</span></li>";
        })
        .join("");
    }

    // Nearby facilities
    var nearEl = document.getElementById("fh-prop-nearby");
    if (nearEl && prop.nearby) {
      nearEl.innerHTML = prop.nearby
        .map(function (n) {
          return '<li class="mb-2"><i class="fa fa-map-pin text-danger mr-2"></i>' + n + "</li>";
        })
        .join("");
    }

    // Agent sidebar
    if (window.FH_AGENTS) {
      var agent =
        window.FH_AGENTS.filter(function (a) { return a.id === prop.agentId; })[0] ||
        window.FH_AGENTS[0];
      var aName = document.getElementById("fh-agent-name");
      var aRole = document.getElementById("fh-agent-role");
      var aImg = document.getElementById("fh-agent-img");
      var aCity = document.getElementById("fh-agent-city");
      if (aName) aName.textContent = agent.name;
      if (aRole) aRole.textContent = agent.role;
      if (aImg) aImg.src = agent.avatar;
      if (aCity) aCity.textContent = agent.city + ", " + agent.state + " (Sample Office)";
    }

    // Similar properties
    var simEl = document.getElementById("fh-similar-properties");
    if (simEl) {
      var sims = window.FH_PROPERTIES.filter(function (x) { return x.id !== prop.id; }).slice(0, 3);
      simEl.innerHTML = sims
        .map(function (s) {
          return (
            '<div class="item col-lg-4 col-md-6 col-xs-12">' +
            '<div class="project-single">' +
            '<div class="project-inner project-head"><div class="homes">' +
            '<a class="homes-img" href="single-property-1.html?id=' + encodeURIComponent(s.id) + '">' +
            '<div class="homes-tag button alt ' + (s.status === "Rent" ? "rent" : "sale") + '">' + (s.status === "Rent" ? "For Rent" : "For Sale") + "</div>" +
            '<div class="homes-price">' + s.priceDisplay + "</div>" +
            '<img alt="' + s.title + '" class="img-responsive" loading="lazy" src="' + s.image + '"/>' +
            "</a></div></div>" +
            '<div class="homes-content">' +
            '<h3><a href="single-property-1.html?id=' + encodeURIComponent(s.id) + '">' + s.title + "</a></h3>" +
            '<p class="homes-address mb-3"><i class="fa fa-map-marker"></i><span>' + s.location + "</span></p>" +
            '<ul class="homes-list clearfix"><li><span>' + (s.bedrooms ? s.bedrooms + " Beds" : s.category) + "</span></li><li><span>" + s.areaDisplay + "</span></li></ul>" +
            "</div></div></div>"
          );
        })
        .join("");
    }
  }

  /* -----------------------------------------------------------
   * 4. Dynamic Agent Details Page (agent-details.html?agent=)
   * ----------------------------------------------------------- */
  function initAgentDetailsPage() {
    var nameEl = document.getElementById("fh-agent-detail-name");
    if (!nameEl || !window.FH_AGENTS) return;

    var aid = getParam("agent") || "rahul-sharma";
    var agent =
      window.FH_AGENTS.filter(function (a) { return a.id === aid; })[0] ||
      window.FH_AGENTS[0];

    document.title = agent.name + " (" + agent.city + ") | FindHouses India";
    nameEl.textContent = agent.name + " — " + agent.city;

    var cardName = document.getElementById("fh-agent-card-name");
    if (cardName) cardName.textContent = agent.name;
    var bioEl = document.getElementById("fh-agent-bio");
    if (bioEl) bioEl.textContent = agent.bio;
    var imgEl = document.getElementById("fh-agent-photo");
    if (imgEl) imgEl.src = agent.cardImage;
    var badgeEl = document.getElementById("fh-agent-agency-badge");
    if (badgeEl) badgeEl.src = agent.badgeImage;
    var agencyEl = document.getElementById("fh-agent-agency-name");
    if (agencyEl) agencyEl.textContent = agent.agency;
    var cityEl = document.getElementById("fh-agent-location");
    if (cityEl) cityEl.textContent = agent.city + ", " + agent.state + " (Sample Data)";
    var emailEl = document.getElementById("fh-agent-email");
    if (emailEl) emailEl.textContent = agent.email;

    var listEl = document.getElementById("fh-agent-listings");
    if (listEl && window.FH_PROPERTIES) {
      var props = window.FH_PROPERTIES.filter(function (p) { return p.agentId === agent.id; });
      if (!props.length) props = window.FH_PROPERTIES.slice(0, 2);
      listEl.innerHTML = props
        .slice(0, 4)
        .map(function (p) {
          return (
            '<div class="item col-lg-6 col-md-6 col-xs-12">' +
            '<div class="project-single">' +
            '<div class="project-inner project-head"><div class="homes">' +
            '<a class="homes-img" href="single-property-1.html?id=' + encodeURIComponent(p.id) + '">' +
            '<div class="homes-tag button alt ' + (p.status === "Rent" ? "rent" : "sale") + '">' + (p.status === "Rent" ? "For Rent" : "For Sale") + "</div>" +
            '<div class="homes-price">' + p.priceDisplay + "</div>" +
            '<img alt="' + p.title + '" class="img-responsive" loading="lazy" src="' + p.image + '"/>' +
            "</a></div></div>" +
            '<div class="homes-content">' +
            '<h3><a href="single-property-1.html?id=' + encodeURIComponent(p.id) + '">' + p.title + "</a></h3>" +
            '<p class="homes-address mb-3"><i class="fa fa-map-marker"></i><span>' + p.location + "</span></p>" +
            '<ul class="homes-list clearfix"><li><span>' + (p.bedrooms ? p.bedrooms + " Beds" : p.category) + "</span></li><li><span>" + p.areaDisplay + "</span></li></ul>" +
            "</div></div></div>"
          );
        })
        .join("");
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHomeSearch();
    initListingsPage();
    initSinglePropertyPage();
    initAgentDetailsPage();
  });
})(window, document);
