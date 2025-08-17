# Copyright (c) 2025, Techstation and contributors
# For license information, please see license.txt

import frappe
from frappe import _
from frappe.model.document import Document
from frappe.utils import getdate

class FleetVehicle(Document):
	def validate(self):
		if getdate(self.start_date) > getdate(self.end_date):
			frappe.throw(_("Insurance Start date should be less than Insurance End date"))
		if getdate(self.license_start_date) > getdate(self.license__end_date):
			frappe.throw(_("License Start date should be less than License End date"))