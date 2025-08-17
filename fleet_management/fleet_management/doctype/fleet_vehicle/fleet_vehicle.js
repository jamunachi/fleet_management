// Copyright (c) 2025, Techstation and contributors
// For license information, please see license.txt

frappe.ui.form.on("Fleet Vehicle", {
    refresh(frm) {

    },
    license_plate(frm) {
        if (frm.doc.license_plate) {
            frm.set_value("license_number", frm.doc.license_plate);
        }
    },
    ownership_type(frm) {
        if (frm.doc.ownership_type === "ThirdParty") {
            frm.set_df_property("external_contract_id", "hidden", 0);
            frm.set_df_property("external_contract_id", "reqd", 1);
        } else {
            frm.set_df_property("external_contract_id", "hidden", 1);
            frm.set_df_property("external_contract_id", "reqd", 0);
            frm.set_value("external_contract_id", null);
        }
    }
});
