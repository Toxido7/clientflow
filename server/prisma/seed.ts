import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

function monthsAgo(months: number) {
  const date = new Date();
  date.setMonth(date.getMonth() - months);
  return date;
}

function daysFromNow(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
}

async function main() {
  const demoPassword = "ChangeMe123!";
  const passwordHash = await bcrypt.hash(demoPassword, 10);

  await prisma.clientTag.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.activityLog.deleteMany();
  await prisma.task.deleteMany();
  await prisma.client.deleteMany();
  await prisma.user.deleteMany();

  const [admin, staffA, staffB] = await Promise.all([
    prisma.user.create({
      data: {
        name: "Avery Carter",
        email: "admin@clientflow.local",
        passwordHash,
        role: "ADMIN",
        isActive: true,
        createdAt: monthsAgo(8),
      },
    }),
    prisma.user.create({
      data: {
        name: "Maya Brooks",
        email: "maya@clientflow.local",
        passwordHash,
        role: "STAFF",
        isActive: true,
        createdAt: monthsAgo(6),
      },
    }),
    prisma.user.create({
      data: {
        name: "Noah Bennett",
        email: "noah@clientflow.local",
        passwordHash,
        role: "STAFF",
        isActive: true,
        createdAt: monthsAgo(4),
      },
    }),
  ]);

  const [priorityTag, onboardingTag, retainedTag] = await Promise.all([
    prisma.tag.create({
      data: {
        name: "Priority",
        color: "#0f172a",
      },
    }),
    prisma.tag.create({
      data: {
        name: "Onboarding",
        color: "#2563eb",
      },
    }),
    prisma.tag.create({
      data: {
        name: "Retained",
        color: "#059669",
      },
    }),
  ]);

  const clients = await Promise.all([
    prisma.client.create({
      data: {
        fullName: "Olivia Turner",
        company: "Northstar Studio",
        email: "olivia@northstarstudio.com",
        phone: "+1 415 555 0142",
        country: "United States",
        status: "ACTIVE",
        notes: "Monthly design retainer with ongoing site optimization and campaign landing pages.",
        createdById: admin.id,
        assignedUserId: staffA.id,
        createdAt: monthsAgo(5),
      },
    }),
    prisma.client.create({
      data: {
        fullName: "Daniel Kim",
        company: "Harbor Legal Group",
        email: "daniel@harborlegal.com",
        phone: "+1 646 555 0188",
        country: "United States",
        status: "VIP",
        notes: "High-touch consulting client with executive reporting and fast-turnaround requests.",
        createdById: admin.id,
        assignedUserId: staffB.id,
        createdAt: monthsAgo(4),
      },
    }),
    prisma.client.create({
      data: {
        fullName: "Sofia Alvarez",
        company: "Summit Health Partners",
        email: "sofia@summithealthpartners.com",
        phone: "+34 91 555 0112",
        country: "Spain",
        status: "LEAD",
        notes: "Qualified lead reviewing a proposed CRM cleanup and onboarding package.",
        createdById: staffA.id,
        assignedUserId: staffA.id,
        createdAt: monthsAgo(2),
      },
    }),
    prisma.client.create({
      data: {
        fullName: "Marcus Reid",
        company: "Blue Oak Advisory",
        email: "marcus@blueoakadvisory.com",
        phone: "+44 20 5550 0191",
        country: "United Kingdom",
        status: "INACTIVE",
        notes: "Previous client currently paused after Q4 strategy engagement.",
        createdById: staffB.id,
        assignedUserId: staffB.id,
        createdAt: monthsAgo(7),
      },
    }),
    prisma.client.create({
      data: {
        fullName: "Priya Nair",
        company: "Elevate Learning Co.",
        email: "priya@elevatelearning.co",
        phone: "+91 22 5555 0164",
        country: "India",
        status: "ACTIVE",
        notes: "Client expanded from website support into recurring task management and reporting.",
        createdById: admin.id,
        assignedUserId: staffA.id,
        createdAt: monthsAgo(1),
      },
    }),
    prisma.client.create({
      data: {
        fullName: "James Holloway",
        company: "Beacon Field Services",
        email: "james@beaconfieldservices.com",
        phone: "+1 312 555 0133",
        country: "United States",
        status: "ACTIVE",
        notes: "Operations-focused account needing recurring task follow-through and internal visibility.",
        createdById: staffB.id,
        assignedUserId: staffB.id,
        createdAt: monthsAgo(0),
      },
    }),
  ]);

  await prisma.clientTag.createMany({
    data: [
      { clientId: clients[0].id, tagId: retainedTag.id },
      { clientId: clients[1].id, tagId: priorityTag.id },
      { clientId: clients[2].id, tagId: onboardingTag.id },
      { clientId: clients[4].id, tagId: retainedTag.id },
      { clientId: clients[5].id, tagId: priorityTag.id },
    ],
  });

  const tasks = await Promise.all([
    prisma.task.create({
      data: {
        title: "Prepare monthly performance report",
        description: "Pull campaign, lead, and conversion metrics into the Northstar Studio executive report.",
        status: "IN_PROGRESS",
        priority: "HIGH",
        dueDate: daysFromNow(2),
        clientId: clients[0].id,
        assignedToId: staffA.id,
        createdById: admin.id,
        createdAt: monthsAgo(0),
      },
    }),
    prisma.task.create({
      data: {
        title: "Update stakeholder dashboard access",
        description: "Provision revised Harbor Legal contacts and confirm permissions for weekly reporting.",
        status: "TODO",
        priority: "MEDIUM",
        dueDate: daysFromNow(5),
        clientId: clients[1].id,
        assignedToId: staffB.id,
        createdById: admin.id,
        createdAt: daysFromNow(-3),
      },
    }),
    prisma.task.create({
      data: {
        title: "Lead discovery follow-up call",
        description: "Finalize scope clarifications and timeline assumptions for Summit Health Partners.",
        status: "TODO",
        priority: "URGENT",
        dueDate: daysFromNow(1),
        clientId: clients[2].id,
        assignedToId: staffA.id,
        createdById: staffA.id,
        createdAt: daysFromNow(-1),
      },
    }),
    prisma.task.create({
      data: {
        title: "Archive paused engagement notes",
        description: "Consolidate delivery notes for Blue Oak Advisory before closing the quarter workspace.",
        status: "DONE",
        priority: "LOW",
        dueDate: daysFromNow(-10),
        clientId: clients[3].id,
        assignedToId: staffB.id,
        createdById: staffB.id,
        createdAt: monthsAgo(1),
      },
    }),
    prisma.task.create({
      data: {
        title: "Review onboarding checklist",
        description: "Walk through kickoff materials and confirm open action items with Elevate Learning Co.",
        status: "IN_PROGRESS",
        priority: "HIGH",
        dueDate: daysFromNow(3),
        clientId: clients[4].id,
        assignedToId: staffA.id,
        createdById: admin.id,
        createdAt: daysFromNow(-4),
      },
    }),
    prisma.task.create({
      data: {
        title: "Resolve overdue task dependencies",
        description: "Unblock outstanding Beacon Field Services items and update delivery sequence.",
        status: "OVERDUE",
        priority: "URGENT",
        dueDate: daysFromNow(-2),
        clientId: clients[5].id,
        assignedToId: staffB.id,
        createdById: staffB.id,
        createdAt: daysFromNow(-5),
      },
    }),
    prisma.task.create({
      data: {
        title: "Finalize content approval notes",
        description: "Capture stakeholder edits and publish the approved Northstar landing page revision.",
        status: "DONE",
        priority: "MEDIUM",
        dueDate: daysFromNow(-1),
        clientId: clients[0].id,
        assignedToId: staffA.id,
        createdById: admin.id,
        createdAt: daysFromNow(-8),
      },
    }),
  ]);

  await prisma.activityLog.createMany({
    data: [
      {
        action: "USER_REGISTERED",
        entityType: "user",
        entityId: admin.id,
        message: "Avery Carter set up the primary ClientFlow workspace.",
        userId: admin.id,
        createdAt: monthsAgo(8),
      },
      {
        action: "CLIENT_CREATED",
        entityType: "client",
        entityId: clients[0].id,
        message: "Created client record for Northstar Studio.",
        userId: admin.id,
        createdAt: monthsAgo(5),
      },
      {
        action: "CLIENT_CREATED",
        entityType: "client",
        entityId: clients[1].id,
        message: "Added Harbor Legal Group as a VIP account.",
        userId: admin.id,
        createdAt: monthsAgo(4),
      },
      {
        action: "TASK_CREATED",
        entityType: "task",
        entityId: tasks[0].id,
        message: "Created the monthly performance report task for Northstar Studio.",
        userId: admin.id,
        createdAt: daysFromNow(-6),
      },
      {
        action: "TASK_STATUS_CHANGED",
        entityType: "task",
        entityId: tasks[0].id,
        message: "Moved monthly performance report to in progress.",
        userId: staffA.id,
        createdAt: daysFromNow(-2),
      },
      {
        action: "CLIENT_STATUS_CHANGED",
        entityType: "client",
        entityId: clients[4].id,
        message: "Marked Elevate Learning Co. as active after onboarding kickoff.",
        userId: admin.id,
        createdAt: daysFromNow(-7),
      },
      {
        action: "TASK_CREATED",
        entityType: "task",
        entityId: tasks[5].id,
        message: "Created an urgent follow-up task for Beacon Field Services.",
        userId: staffB.id,
        createdAt: daysFromNow(-5),
      },
      {
        action: "USER_ROLE_CHANGED",
        entityType: "user",
        entityId: staffB.id,
        message: "Reviewed Noah Bennett's permissions and kept staff access aligned.",
        userId: admin.id,
        createdAt: daysFromNow(-4),
      },
      {
        action: "TASK_COMPLETED",
        entityType: "task",
        entityId: tasks[6].id,
        message: "Completed content approval notes for Northstar Studio.",
        userId: staffA.id,
        createdAt: daysFromNow(-1),
      },
    ],
  });

  console.log("Seeded demo workspace for ClientFlow.");
  console.log("Admin login: admin@clientflow.local / ChangeMe123!");
  console.log("Staff login: maya@clientflow.local / ChangeMe123!");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
