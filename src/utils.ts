import { Parking as PrismaParking, Section as PrismaSection } from "@prisma/client";
import { Parking, Section } from "./generated/graphql";

/**
 * Converts a Prisma Parking entity to GraphQL Parking type
 * by converting DateTime objects to ISO strings
 */
type PrismaParkingWithSections = PrismaParking & {
  sections?: PrismaSection[];
};

export function toGraphQLSection(section: PrismaSection): Section {
  return {
    id: section.id,
    name: section.name,
    type: section.type,
    numberOfspots: section.numberOfspots,
    createdAt: section.createdAt.toISOString(),
    updatedAt: section.updatedAt.toISOString(),
    parkingId: section.parkingId,
  };
}

export function toGraphQLParking(parking: PrismaParkingWithSections): Parking {
  return {
    id: parking.id,
    name: parking.name,
    address: parking.address,
    capacity: parking.capacity,
    hourlyRate: parking.hourlyRate,
    isAvailable: parking.isAvailable,
    createdAt: parking.createdAt.toISOString(),
    updatedAt: parking.updatedAt.toISOString(),
    sections: parking.sections ? parking.sections.map(toGraphQLSection) : [],
  };
}
