// Copyright (c) 2025, Techstation and contributors
// For license information, please see license.txt

 frappe.ui.form.on("Remote Control Log", {
 	refresh(frm) {

 	},
    validate(frm) {
        frm.set_value("date", frappe.datetime.now_datetime());
    }
 });
