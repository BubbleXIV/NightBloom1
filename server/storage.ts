import {
  users,
  pages,
  staff,
  altCharacters,
  menuCategories,
  menuItems,
  images,
  type User,
  type UpsertUser,
  type Page,
  type InsertPage,
  type Staff,
  type InsertStaff,
  type AltCharacter,
  type InsertAltCharacter,
  type MenuCategory,
  type InsertMenuCategory,
  type MenuItem,
  type InsertMenuItem,
  type Image,
  type InsertImage,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, asc } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Page operations
  getPages(): Promise<Page[]>;
  getPublishedPages(): Promise<Page[]>;
  getPageBySlug(slug: string): Promise<Page | undefined>;
  createPage(page: InsertPage): Promise<Page>;
  updatePage(id: string, page: Partial<InsertPage>): Promise<Page>;
  deletePage(id: string): Promise<void>;
  updatePageOrder(pageId: string, order: number): Promise<void>;
  
  // Staff operations
  getStaff(): Promise<Staff[]>;
  getVisibleStaff(): Promise<Staff[]>;
  getStaffById(id: string): Promise<Staff | undefined>;
  createStaff(staff: InsertStaff): Promise<Staff>;
  updateStaff(id: string, staff: Partial<InsertStaff>): Promise<Staff>;
  deleteStaff(id: string): Promise<void>;
  updateStaffOrder(staffId: string, order: number): Promise<void>;
  
  // Alt character operations
  getAltCharacters(staffId: string): Promise<AltCharacter[]>;
  createAltCharacter(altCharacter: InsertAltCharacter): Promise<AltCharacter>;
  updateAltCharacter(id: string, altCharacter: Partial<InsertAltCharacter>): Promise<AltCharacter>;
  deleteAltCharacter(id: string): Promise<void>;
  
  // Menu operations
  getMenuCategories(): Promise<MenuCategory[]>;
  getVisibleMenuCategories(): Promise<MenuCategory[]>;
  createMenuCategory(category: InsertMenuCategory): Promise<MenuCategory>;
  updateMenuCategory(id: string, category: Partial<InsertMenuCategory>): Promise<MenuCategory>;
  deleteMenuCategory(id: string): Promise<void>;
  
  getMenuItems(categoryId?: string): Promise<MenuItem[]>;
  getVisibleMenuItems(categoryId?: string): Promise<MenuItem[]>;
  createMenuItem(item: InsertMenuItem): Promise<MenuItem>;
  updateMenuItem(id: string, item: Partial<InsertMenuItem>): Promise<MenuItem>;
  deleteMenuItem(id: string): Promise<void>;
  
  // Image operations
  saveImage(image: InsertImage): Promise<Image>;
  getImage(id: string): Promise<Image | undefined>;
  getUserImages(userId: string): Promise<Image[]>;
  deleteImage(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Page operations
  async getPages(): Promise<Page[]> {
    return await db.select().from(pages).orderBy(asc(pages.navigationOrder), asc(pages.title));
  }

  async getPublishedPages(): Promise<Page[]> {
    return await db.select().from(pages)
      .where(eq(pages.isPublished, true))
      .orderBy(asc(pages.navigationOrder), asc(pages.title));
  }

  async getPageBySlug(slug: string): Promise<Page | undefined> {
    const [page] = await db.select().from(pages).where(eq(pages.slug, slug));
    return page;
  }

  async createPage(page: InsertPage): Promise<Page> {
    const [newPage] = await db.insert(pages).values(page).returning();
    return newPage;
  }

  async updatePage(id: string, page: Partial<InsertPage>): Promise<Page> {
    const [updatedPage] = await db
      .update(pages)
      .set({ ...page, updatedAt: new Date() })
      .where(eq(pages.id, id))
      .returning();
    return updatedPage;
  }

  async deletePage(id: string): Promise<void> {
    await db.delete(pages).where(eq(pages.id, id));
  }

  async updatePageOrder(pageId: string, order: number): Promise<void> {
    await db.update(pages)
      .set({ navigationOrder: order })
      .where(eq(pages.id, pageId));
  }

  // Staff operations
  async getStaff(): Promise<Staff[]> {
    return await db.select().from(staff).orderBy(asc(staff.displayOrder), asc(staff.characterName));
  }

  async getVisibleStaff(): Promise<Staff[]> {
    return await db.select().from(staff)
      .where(eq(staff.isVisible, true))
      .orderBy(asc(staff.displayOrder), asc(staff.characterName));
  }

  async getStaffById(id: string): Promise<Staff | undefined> {
    const [staffMember] = await db.select().from(staff).where(eq(staff.id, id));
    return staffMember;
  }

  async createStaff(staffData: InsertStaff): Promise<Staff> {
    const [newStaff] = await db.insert(staff).values(staffData).returning();
    return newStaff;
  }

  async updateStaff(id: string, staffData: Partial<InsertStaff>): Promise<Staff> {
    const [updatedStaff] = await db
      .update(staff)
      .set({ ...staffData, updatedAt: new Date() })
      .where(eq(staff.id, id))
      .returning();
    return updatedStaff;
  }

  async deleteStaff(id: string): Promise<void> {
    await db.delete(staff).where(eq(staff.id, id));
  }

  async updateStaffOrder(staffId: string, order: number): Promise<void> {
    await db.update(staff)
      .set({ displayOrder: order })
      .where(eq(staff.id, staffId));
  }

  // Alt character operations
  async getAltCharacters(staffId: string): Promise<AltCharacter[]> {
    return await db.select().from(altCharacters)
      .where(eq(altCharacters.staffId, staffId))
      .orderBy(asc(altCharacters.characterName));
  }

  async createAltCharacter(altCharacterData: InsertAltCharacter): Promise<AltCharacter> {
    const [newAltCharacter] = await db.insert(altCharacters).values(altCharacterData).returning();
    return newAltCharacter;
  }

  async updateAltCharacter(id: string, altCharacterData: Partial<InsertAltCharacter>): Promise<AltCharacter> {
    const [updatedAltCharacter] = await db
      .update(altCharacters)
      .set(altCharacterData)
      .where(eq(altCharacters.id, id))
      .returning();
    return updatedAltCharacter;
  }

  async deleteAltCharacter(id: string): Promise<void> {
    await db.delete(altCharacters).where(eq(altCharacters.id, id));
  }

  // Menu operations
  async getMenuCategories(): Promise<MenuCategory[]> {
    return await db.select().from(menuCategories).orderBy(asc(menuCategories.displayOrder), asc(menuCategories.name));
  }

  async getVisibleMenuCategories(): Promise<MenuCategory[]> {
    return await db.select().from(menuCategories)
      .where(eq(menuCategories.isVisible, true))
      .orderBy(asc(menuCategories.displayOrder), asc(menuCategories.name));
  }

  async createMenuCategory(categoryData: InsertMenuCategory): Promise<MenuCategory> {
    const [newCategory] = await db.insert(menuCategories).values(categoryData).returning();
    return newCategory;
  }

  async updateMenuCategory(id: string, categoryData: Partial<InsertMenuCategory>): Promise<MenuCategory> {
    const [updatedCategory] = await db
      .update(menuCategories)
      .set(categoryData)
      .where(eq(menuCategories.id, id))
      .returning();
    return updatedCategory;
  }

  async deleteMenuCategory(id: string): Promise<void> {
    await db.delete(menuCategories).where(eq(menuCategories.id, id));
  }

  async getMenuItems(categoryId?: string): Promise<MenuItem[]> {
    const query = db.select().from(menuItems);
    if (categoryId) {
      return await query.where(eq(menuItems.categoryId, categoryId))
        .orderBy(asc(menuItems.displayOrder), asc(menuItems.name));
    }
    return await query.orderBy(asc(menuItems.displayOrder), asc(menuItems.name));
  }

  async getVisibleMenuItems(categoryId?: string): Promise<MenuItem[]> {
    if (categoryId) {
      return await db.select().from(menuItems)
        .where(eq(menuItems.isVisible, true) && eq(menuItems.categoryId, categoryId))
        .orderBy(asc(menuItems.displayOrder), asc(menuItems.name));
    }
    return await db.select().from(menuItems)
      .where(eq(menuItems.isVisible, true))
      .orderBy(asc(menuItems.displayOrder), asc(menuItems.name));
  }

  async createMenuItem(itemData: InsertMenuItem): Promise<MenuItem> {
    const [newItem] = await db.insert(menuItems).values(itemData).returning();
    return newItem;
  }

  async updateMenuItem(id: string, itemData: Partial<InsertMenuItem>): Promise<MenuItem> {
    const [updatedItem] = await db
      .update(menuItems)
      .set({ ...itemData, updatedAt: new Date() })
      .where(eq(menuItems.id, id))
      .returning();
    return updatedItem;
  }

  async deleteMenuItem(id: string): Promise<void> {
    await db.delete(menuItems).where(eq(menuItems.id, id));
  }

  // Image operations
  async saveImage(imageData: InsertImage): Promise<Image> {
    const [newImage] = await db.insert(images).values(imageData).returning();
    return newImage;
  }

  async getImage(id: string): Promise<Image | undefined> {
    const [image] = await db.select().from(images).where(eq(images.id, id));
    return image;
  }

  async getUserImages(userId: string): Promise<Image[]> {
    return await db.select().from(images)
      .where(eq(images.uploadedBy, userId))
      .orderBy(desc(images.createdAt));
  }

  async deleteImage(id: string): Promise<void> {
    await db.delete(images).where(eq(images.id, id));
  }
}

export const storage = new DatabaseStorage();
