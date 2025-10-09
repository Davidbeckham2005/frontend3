const apieroor = require("../api-error");
const ContactService = require("../services/contact.services");

const MongoDB = require("../utils/mongodb.util");

exports.create = async (req, res, next) => {
    if (!req.body?.name) return next(new apieroor(400, "Name can not be empty"));

    try {
        const contactService = new ContactService(MongoDB.client);
        const document = await contactService.create(req.body);
        return res.send(document);
    } catch (err) {
        return next(
            new apieroor(500, "An error occurred while creating the contact"));
    }
};
exports.findAll = async (req, res, next) => {
    let document = [];
    try {
        const contactService = new ContactService(MongoDB.client);
        const { name } = req.query;
        if (name) {
            document = await contactService.findByName(name);
        }
        else {
            document = await contactService.find({});
        }
    } catch (err) {
        return next(new apieroor(500, "An error occured while retrieving contacts"))
    }
    return res.send(document);
};
exports.FindOne = async (req, res, next) => {
    try {
        const contactService = new ContactService(MongoDB.client);
        const document = await contactService.findById(req.params.id);
        if (!document) {
            return next(new apieroor(404, "Contact not found"));
        }
        return res.send(document);
    } catch (err) {
        return next(new apieroor(500, `Error retrieving contact with id=${req.params.id}`));
    }
};
exports.update = async (req, res, next) => {
    try {
        const contactService = new ContactService(MongoDB.client);
        const document = await contactService.update(req.params.id, req.body);
        if (!document) {
            return next(new apieroor(404, "Contact not found"));
        }
        return res.send("Contact was updated successfully");
    }
    catch {
        return next(new apieroor(500, `Error updating contact with id=${req.params.id}`))
    }
};
exports.delete = async (req, res, next) => {
    try {
        const contactService = new ContactService(MongoDB.client);
        const document = await contactService.delete(req.params.id);
        if (!document) {
            return next(new apieroor(404, "contact not found"));

        }
        return res.send("delete completely!");
    } catch {
        return next(new apieroor(500, `Could not delete contact with id=${req.params.id}`)
        )
    }
};
exports.deleteAll = async (req, res, next) => {
    try {
        const contactService = new ContactService(MongoDB.client);
        const deleteCount = await contactService.deleteAll();
        return res.send(`${deleteCount} contact be deleted!`);
    } catch {
        return next(new apieroor(500, "An error occured"));
    }
};
exports.findAllFavorite = async (req, res, next) => {
    try {
        const contactService = new ContactService(MongoDB.client);
        const document = await contactService.findAllFavorite();
        return res.send(document);
    } catch (error) {
        return next(new apieroor(500, "An error occured retrieving favorite contacts"));
    }

};