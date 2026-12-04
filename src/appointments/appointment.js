/**
 * Appointment booking helpers for the Hospital Management System.
 * The caller persists the returned appointment and sends notifications.
 */
export function isDoctorAvailable(appointments, doctorId, startsAt, endsAt) {
  const start = new Date(startsAt).getTime();
  const end = new Date(endsAt).getTime();
  if (!doctorId || !Number.isFinite(start) || !Number.isFinite(end) || end <= start) {
    throw new Error("A valid doctor and appointment time range are required.");
  }
  return !appointments.some((item) =>
    item.doctorId === doctorId &&
    item.status !== "cancelled" &&
    start < new Date(item.endsAt).getTime() &&
    end > new Date(item.startsAt).getTime()
  );
}

export function bookAppointment(appointments, input) {
  if (!isDoctorAvailable(appointments, input.doctorId, input.startsAt, input.endsAt)) {
    throw new Error("Doctor is not available for the selected time slot.");
  }
  return {
    id: input.id,
    patientId: input.patientId,
    doctorId: input.doctorId,
    startsAt: input.startsAt,
    endsAt: input.endsAt,
    urgency: input.urgency ?? "routine",
    status: "booked"
  };
}
