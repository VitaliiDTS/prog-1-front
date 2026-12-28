"use client";

import { useState, type ReactNode } from "react";
import { AdminDishForm } from "@/components/admin-dish-form";
import { AdminDishRow } from "@/components/admin-dish-row";
import { AdminSectionForm } from "@/components/admin-section-form";
import { Modal } from "@/components/modal";
import type { MenuComponent, MenuSection, RestaurantDetail } from "@/lib/types";

type Editing =
  | { kind: "section"; section?: MenuSection }
  | {
      kind: "dish";
      type: MenuComponent["type"];
      sectionId: string;
      dish?: MenuComponent;
    };

export function AdminMenu({ restaurant }: { restaurant: RestaurantDetail }) {
  const [editing, setEditing] = useState<Editing | null>(null);
  const close = () => setEditing(null);
  const title = editing === null ? "" : titleOf(editing);
  const hasDishes = restaurant.menu.some(
    (section) => section.components.length > 0,
  );

  return (
    <>
      {restaurant.menu.length === 0 && (
        <p className="rounded-[20px] bg-white px-5 py-6 text-muted shadow-flat">
          The menu is empty. Start with a section such as “Soups”, then add
          dishes to it.
        </p>
      )}

      {restaurant.menu.map((section) => (
        <section
          key={section.id}
          aria-label={section.name}
          className="flex flex-col gap-3"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h2 className="font-display text-xl font-medium tracking-tight">
              {section.name}
            </h2>
            <SmallButton
              label={`Edit the section ${section.name}`}
              onClick={() => setEditing({ kind: "section", section })}
            >
              Edit
            </SmallButton>
            <span className="ml-auto flex gap-2">
              <SmallButton
                label={`Add a dish to ${section.name}`}
                onClick={() =>
                  setEditing({
                    kind: "dish",
                    type: "ITEM",
                    sectionId: section.id,
                  })
                }
              >
                + Dish
              </SmallButton>
              {hasDishes && (
                <SmallButton
                  label={`Add a combo to ${section.name}`}
                  onClick={() =>
                    setEditing({
                      kind: "dish",
                      type: "COMBO",
                      sectionId: section.id,
                    })
                  }
                >
                  + Combo
                </SmallButton>
              )}
            </span>
          </div>
          {section.components.length === 0 ? (
            <p className="rounded-[20px] bg-white px-5 py-3.5 text-muted shadow-flat">
              No dishes here yet. Customers will not see this section.
            </p>
          ) : (
            <ul className="flex flex-col gap-2">
              {section.components.map((dish) => (
                <li key={dish.id}>
                  <AdminDishRow
                    dish={dish}
                    onEdit={() =>
                      setEditing({
                        kind: "dish",
                        type: dish.type,
                        sectionId: section.id,
                        dish,
                      })
                    }
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <button
        type="button"
        onClick={() => setEditing({ kind: "section" })}
        className="min-h-12 self-start rounded-2xl border border-edge bg-white px-5 font-semibold hover:bg-sand"
      >
        Add a section
      </button>

      <Modal open={editing !== null} title={title} onClose={close}>
        <div className="flex flex-col gap-4 px-5 py-6 sm:px-6">
          <h2 className="pr-10 font-display text-xl font-medium tracking-tight">
            {title}
          </h2>
          {editing?.kind === "section" && (
            <AdminSectionForm
              restaurantId={restaurant.id}
              section={editing.section}
              onDone={close}
            />
          )}
          {editing?.kind === "dish" && (
            <AdminDishForm
              restaurant={restaurant}
              type={editing.type}
              sectionId={editing.sectionId}
              dish={editing.dish}
              onDone={close}
            />
          )}
        </div>
      </Modal>
    </>
  );
}

function titleOf(editing: Editing): string {
  if (editing.kind === "section") {
    return editing.section?.name ?? "New section";
  }
  if (editing.dish !== undefined) {
    return editing.dish.name;
  }
  return editing.type === "COMBO" ? "New combo" : "New dish";
}

interface SmallButtonProps {
  label: string;
  onClick: () => void;
  children: ReactNode;
}

function SmallButton({ label, onClick, children }: SmallButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="min-h-10 rounded-full border border-edge bg-white px-3.5 text-sm font-semibold hover:bg-sand"
    >
      {children}
    </button>
  );
}
