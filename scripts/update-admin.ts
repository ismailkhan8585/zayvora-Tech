import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

async function updateAdmin() {
  const adminEmail = process.env.ADMIN_USER || "saudiscraptrader@gmail.com"
  const adminPassword = process.env.ADMIN_PASS || "admin123"

  try {
    // Hash the password
    const hashedPassword = await bcrypt.hash(adminPassword, 10)

    // First, try to find existing admin user
    let admin = await prisma.user.findFirst({
      where: {
        role: "ADMIN"
      }
    })

    if (admin) {
      // Update existing admin
      admin = await prisma.user.update({
        where: { id: admin.id },
        data: {
          email: adminEmail,
          password: hashedPassword,
          name: "Admin"
        }
      })
      console.log("✅ Updated admin user:")
      console.log("   Email:", admin.email)
      console.log("   ID:", admin.id)
    } else {
      // Create new admin if doesn't exist
      admin = await prisma.user.create({
        data: {
          email: adminEmail,
          password: hashedPassword,
          name: "Admin",
          role: "ADMIN"
        }
      })
      console.log("✅ Created new admin user:")
      console.log("   Email:", admin.email)
      console.log("   ID:", admin.id)
    }
  } catch (error) {
    console.error("❌ Error updating admin:", error)
    process.exit(1)
  } finally {
    await prisma.$disconnect()
  }
}

updateAdmin()
