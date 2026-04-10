import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Industry, IndustryDocument } from "../schemas/industry.schema";
import { Model } from "mongoose";

@Injectable()
export class IndustryService{
  constructor(
    @InjectModel(Industry.name)
    private readonly industryModel: Model<IndustryDocument>
  ) {}
}
