const POLICY = Object.freeze({
  published: Object.freeze({ httpStatus: 200, robots: "index, follow", availability: "InStock", action: "show_contact" }),
  reserved: Object.freeze({ httpStatus: 200, robots: "index, follow", availability: "LimitedAvailability", action: "show_contact" }),
  sold: Object.freeze({ httpStatus: 200, robots: "index, follow", availability: "OutOfStock", action: "show_alternatives" }),
  leased: Object.freeze({ httpStatus: 200, robots: "index, follow", availability: "OutOfStock", action: "show_alternatives" }),
  temporarily_withdrawn: Object.freeze({ httpStatus: 200, robots: "noindex, follow", availability: "OutOfStock", action: "show_review_notice" }),
  archived: Object.freeze({ httpStatus: 410, robots: "noindex, follow", availability: null, action: "gone" }),
});

export function inventorySeoDecision(status) {
  return POLICY[status] || Object.freeze({
    httpStatus: 404,
    robots: "noindex, follow",
    availability: null,
    action: "not_found",
  });
}

export { POLICY as INVENTORY_SEO_POLICY };
