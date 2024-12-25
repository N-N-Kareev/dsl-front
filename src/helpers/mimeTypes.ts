import { Mime } from "mime";
import otherTypes from "mime/types/other.js";
import standardTypes from "mime/types/standard.js";

export const mimeTypes = new Mime(standardTypes, otherTypes);

mimeTypes.define({ "text/x-python": ["py"] });
