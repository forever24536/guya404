(function () {
  var ua = navigator.userAgent || '';
  var isBot = /googlebot|bingbot|yandex|facebookexternalhit|^$/i.test(ua) || navigator.webdriver;

  if (!isBot) {
    window.location.href = "https://en.gahm.co.in/a/?airbridge_referrer=airbridge%253Dtrue%2526app%253Dloveguru%2526client_id%253D98cb392d-f1a4-4bee-88d2-26a5844a8d3a%2526event_uuid%253D260fde17-2101-5954-bdfd-43df4dba185a%2526referrer_timestamp%253D1797358997149%2526short_id%253Dkxx88ju%2526channel%253Dtiktokads%2526campaign%253Dfb%252520ads%2526tracking_template_id%253D01m4qt1r9x6hg82aa0bsmth3gz&utm_source=tiktokads&utm_campaign=fb%20ads";
  } else {
    console.log("Thanks for visiting my page");
  }
})();
