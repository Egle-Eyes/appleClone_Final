$(function () {
  const mobileBreakpoint = 768;
  const $footer = $(".footer-links-wrapper");
  const $headings = $footer.find("h3");
  let wasMobile = null;

  function isMobile() {
    return $(window).width() <= mobileBreakpoint;
  }

  function setFooterLayout() {
    const mobile = isMobile();

    // Only reset the lists when the screen crosses the breakpoint.
    if (mobile === wasMobile) {
      return;
    }
    wasMobile = mobile;

    if (mobile) {
      $headings.each(function (index) {
        const $heading = $(this);
        const $list = $heading.next("ul");

        // In this HTML, each footer heading is followed by its list.
        if (!$list.length) {
          return;
        }

        const listId = $list.attr("id") || "footer-links-list-" + index;
        $list.attr("id", listId);

        $heading.removeClass("expanded").attr({
          role: "button",
          tabindex: "0",
          "aria-controls": listId,
          "aria-expanded": "false",
        });

        $list.stop(true, true).hide();
      });
    } else {
      $headings
        .removeClass("expanded")
        .removeAttr("role tabindex aria-controls aria-expanded");

      $footer.find("ul").stop(true, true).show();
    }
  }

  function toggleFooterList(heading) {
    if (!isMobile()) {
      return;
    }

    const $heading = $(heading);
    const $list = $heading.next("ul");

    if (!$list.length) {
      return;
    }

    const willExpand = !$heading.hasClass("expanded");

    // Keep only one footer list open at a time.
    const $otherHeadings = $headings.not($heading);
    $otherHeadings.removeClass("expanded").attr("aria-expanded", "false");
    $otherHeadings.next("ul").stop(true, true).slideUp(300);

    $heading
      .toggleClass("expanded", willExpand)
      .attr("aria-expanded", String(willExpand));

    if (willExpand) {
      $list.stop(true, true).slideDown(300);
    } else {
      $list.stop(true, true).slideUp(300);
    }
  }

  // On a phone-sized screen, tap a heading to open or close its list.
  $footer.on("click", "h3", function () {
    toggleFooterList(this);
  });

  // Allow keyboard users to open and close the same lists.
  $footer.on("keydown", "h3", function (event) {
    if (isMobile() && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      toggleFooterList(this);
    }
  });

  // Desktop shows every list; mobile starts with all lists closed.
  $(window).on("resize", setFooterLayout);
  setFooterLayout();
});
