import mongoose from "mongoose";
import Registration from "../models/Registration.model.js";

const STATUSES = ["registered", "cancelled"];

// POST create Registrations
export const createRegistration = async (req, res) => {
  const { studentName, email, eventName } = req.body ?? {};
  const registration = new Registration({ studentName, email, eventName });
  await registration.validate();

  const duplicate = await Registration.exists({
    email: registration.email,
    eventName: registration.eventName,
    status: "registered",
  });
  if (duplicate){
    return res
      .status(409)
      .json({ message: "Already registered for this event" });
  }

  await registration.save();
  res.status(201).json(registration);
};

// geg registrations
export const getRegistrations = async (req, res) => {
  const { eventName, status } = req.query;
  const filter = {};

  if (eventName !== undefined) {
    if (typeof eventName !== "string")
      return res.status(400).json({ message: "Invalid eventName filter" });
    filter.eventName = eventName;
  }
  if (status !== undefined) {
    if (!STATUSES.includes(status)) {
      return res
        .status(400)
        .json({ message: `status must be one of the allowed Statuses` });
    }
    filter.status = status;
  }

  const registrations = await Registration.find(filter).sort({ createdAt: -1 });
  res.status(200).json(registrations);
};

// patch cancel registration
export const cancelRegistration = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ message: "Invalid registration ID" });
  }

  const registration = await Registration.findOneAndUpdate(
    { _id: id, status: "registered" },
    { status: "cancelled" },
    { new: true },
  );
  if (registration) return res.status(200).json(registration);

  const exists = await Registration.exists({ _id: id });
  if (!exists)
    return res.status(404).json({ message: "Registration not found" });
  res.status(400).json({ message: "Registration is already cancelled" });
};
