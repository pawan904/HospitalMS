/**
 * Build an auditable notification event for an emergency appointment.
 * Delivery is delegated to the configured email/SMS provider by the caller.
 */
export function buildEmergencyAppointmentEvent(appointment, recipients) {
  if (!appointment?.id || !appointment?.doctorId || !appointment?.patientId) {
    throw new Error("Appointment, doctor and patient identifiers are required.");
  }
  if (!Array.isArray(recipients) || recipients.length === 0) {
    throw new Error("At least one notification recipient is required.");
  }
  return {
    eventType: "EMERGENCY_APPOINTMENT_BOOKED",
    appointmentId: appointment.id,
    urgency: "emergency",
    recipients,
    createdAt: new Date().toISOString(),
    deliveryStatus: "pending"
  };
}
