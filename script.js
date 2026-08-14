(function () {
    var msg = encodeURIComponent("Olá! Gostaria de solicitar um orçamento de calhas.");
    var wraps = document.querySelectorAll("[data-wa-trigger]");
  
    wraps.forEach(function (wrap) {
      var btn = wrap.querySelector(".btn-wa, .btn-primary");
      var options = wrap.querySelectorAll(".wa-option");
  
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var isOpen = wrap.classList.contains("open");
        document.querySelectorAll(".wa-wrap.open").forEach(function (w) {
          w.classList.remove("open");
          var b = w.querySelector(".btn-wa, .btn-primary");
          if (b) b.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          wrap.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
  
      options.forEach(function (opt) {
        opt.addEventListener("click", function () {
          window.open("https://wa.me/" + opt.getAttribute("data-phone") + "?text=" + msg, "_blank", "noopener");
          wrap.classList.remove("open");
          btn.setAttribute("aria-expanded", "false");
        });
      });
    });
  
    document.addEventListener("click", function () {
      document.querySelectorAll(".wa-wrap.open").forEach(function (w) {
        w.classList.remove("open");
        var b = w.querySelector(".btn-wa, .btn-primary");
        if (b) b.setAttribute("aria-expanded", "false");
      });
    });
  })();