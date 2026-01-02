import { Context } from "../../context";
import {
  MutationResolvers,
  ParkingResolvers,
  QueryResolvers,
  Resolvers,
} from "../../generated/graphql";
import { toGraphQLParking, toGraphQLSection } from "../../utils";

const queryResolvers: QueryResolvers<Context> = {
  getAllParkings: async (_parent, _args, context) => {
    if (!context || !context.prisma) {
      throw new Error(
        "Prisma client not available on context. Ensure createContext() is used."
      );
    }

    const parkings = await context.prisma.parking.findMany();
    return parkings.map(toGraphQLParking);
  },
  getParkingById: async (_parent, { id }, context) => {
    const parking = await context.prisma.parking.findUnique({
      where: { id },
    });
    if (!parking) return null;
    return toGraphQLParking(parking);
  },
};

const parkingResolvers: ParkingResolvers<Context> = {
  sections: async (parent, _args, context) => {
    const sections = await context.prisma.section.findMany({
      where: { parkingId: parent.id },
    });
    return sections.map(toGraphQLSection);
  },
};

const mutationResolvers: MutationResolvers<Context> = {
  createParking: async (_parent, { input }, context) => {
    const parking = await context.prisma.parking.create({
      data: {
        name: input.name,
        address: input.address,
        capacity: input.capacity,
        hourlyRate: input.hourlyRate,
        isAvailable: input.isAvailable ?? true,
      },
    });
    return toGraphQLParking(parking);
  },
  updateParking: async (_parent, { id, input }, context) => {
    const updateData: {
      name?: string;
      address?: string;
      capacity?: number;
      hourlyRate?: number;
      isAvailable?: boolean;
    } = {};

    if (input.name !== null && input.name !== undefined) {
      updateData.name = input.name;
    }
    if (input.address !== null && input.address !== undefined) {
      updateData.address = input.address;
    }
    if (input.capacity !== null && input.capacity !== undefined) {
      updateData.capacity = input.capacity;
    }
    if (input.hourlyRate !== null && input.hourlyRate !== undefined) {
      updateData.hourlyRate = input.hourlyRate;
    }
    if (input.isAvailable !== null && input.isAvailable !== undefined) {
      updateData.isAvailable = input.isAvailable;
    }

    const parking = await context.prisma.parking.update({
      where: { id },
      data: updateData,
    });
    return toGraphQLParking(parking);
  },
  deleteParking: async (_parent, { id }, context) => {
    await context.prisma.parking.delete({
      where: { id },
    });
    return true;
  },
  createSection: async (_parent, { input }, context) => {
    const section = await context.prisma.section.create({
      data: {
        name: input.name,
        type: input.type,
        numberOfspots: input.numberOfspots,
        parkingId: input.parkingId,
      },
    });
    return toGraphQLSection(section);
  },
};

export const resolvers: Resolvers<Context> = {
  Query: queryResolvers,
  Parking: parkingResolvers,
  Mutation: mutationResolvers,
};
