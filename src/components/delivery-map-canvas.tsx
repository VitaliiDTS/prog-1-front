"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { config, LngLatBounds, Map as MapLibre, Marker } from "maplibre-gl";
import { useEffect, useRef } from "react";
import type { CourierPosition, DeliveryPlan } from "@/lib/types";

const STYLE_URL = "https://tiles.openfreemap.org/styles/liberty";
const ROUTE_CREDIT =
  'Route <a href="https://project-osrm.org" target="_blank">OSRM</a>';

config.WORKER_URL = "/maplibre/maplibre-gl-worker.mjs";

interface DeliveryMapCanvasProps {
  plan: DeliveryPlan;
  live: boolean;
}

export default function DeliveryMapCanvas({
  plan,
  live,
}: DeliveryMapCanvasProps) {
  const container = useRef<HTMLDivElement>(null);
  const planKey = JSON.stringify({
    orderId: plan.orderId,
    destination: plan.destination,
    route: plan.route,
  });

  useEffect(() => {
    const drawn = JSON.parse(planKey) as Omit<
      DeliveryPlan,
      "courier" | "status" | "restaurant" | "distanceKm"
    >;
    const destination = drawn.destination;
    const element = container.current;
    if (destination === null || drawn.route.length < 2 || element === null) {
      return;
    }

    const map = new MapLibre({
      container: element,
      style: STYLE_URL,
      bounds: drawn.route.reduce(
        (box, point) => box.extend(point),
        new LngLatBounds(drawn.route[0], drawn.route[0]),
      ),
      fitBoundsOptions: { padding: 56, maxZoom: 16 },
      attributionControl: {
        compact: true,
        customAttribution: drawn.route.length > 2 ? ROUTE_CREDIT : undefined,
      },
    });
    const courier = new Marker({ element: dot("courier") });
    let riding = false;

    map.on("load", () => {
      map.addSource("way", {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: { type: "LineString", coordinates: drawn.route },
        },
      });
      map.addLayer({
        id: "way",
        type: "line",
        source: "way",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: {
          "line-color": "#e4572e",
          "line-width": 5,
          "line-opacity": 0.85,
        },
      });
      new Marker({ element: dot("restaurant") })
        .setLngLat(drawn.route[0])
        .addTo(map);
      new Marker({ element: dot("home") })
        .setLngLat([destination.lng, destination.lat])
        .addTo(map);
    });

    const source = live
      ? new EventSource(`/api/orders/${drawn.orderId}/courier`)
      : null;
    source?.addEventListener("courier", (event) => {
      const position = JSON.parse(event.data) as CourierPosition;
      courier.setLngLat([position.lng, position.lat]);
      if (!riding) {
        courier.addTo(map);
        riding = true;
      }
    });

    return () => {
      source?.close();
      map.remove();
    };
  }, [planKey, live]);

  return (
    <div
      ref={container}
      className="h-72 w-full overflow-hidden rounded-[20px] border border-line bg-sand sm:h-80"
    />
  );
}

function dot(kind: "restaurant" | "home" | "courier"): HTMLElement {
  const element = document.createElement("span");
  const size = kind === "courier" ? 20 : 16;
  const colour =
    kind === "restaurant" ? "#e4572e" : kind === "home" ? "#141b34" : "#1f9d55";
  element.style.cssText = `display:block;width:${size}px;height:${size}px;border-radius:9999px;background:${colour};border:3px solid #ffffff;box-shadow:0 2px 6px rgba(20,27,52,0.35)`;
  element.setAttribute(
    "aria-label",
    kind === "restaurant"
      ? "The restaurant"
      : kind === "home"
        ? "Your address"
        : "The courier",
  );
  return element;
}
