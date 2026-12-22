import { useCallback, useEffect, useMemo, useState } from 'react';
import type { LatLngTuple, PinSource, PinType, PinnedPlace } from '../types/climate';
import {
  createPinId,
  MAX_PINNED_PLACES,
  readActivePinId,
  readPinnedPlaces,
  writeActivePinId,
  writePinnedPlaces,
} from '../services/pinnedPlaces';

export function usePinnedPlaces() {
  const [pins, setPins] = useState<PinnedPlace[]>(() => readPinnedPlaces());
  const [activePinId, setActivePinId] = useState<string | null>(() => {
    const storedId = readActivePinId();
    const initialPins = readPinnedPlaces();
    if (storedId && initialPins.some((p) => p.id === storedId)) {
      return storedId;
    }
    return initialPins[0]?.id ?? null;
  });

  useEffect(() => {
    writePinnedPlaces(pins);
  }, [pins]);

  useEffect(() => {
    writeActivePinId(activePinId);
  }, [activePinId]);

  const activePin = useMemo(
    () => pins.find((p) => p.id === activePinId) ?? null,
    [pins, activePinId]
  );

  const addPin = useCallback(
    (input: {
      type: PinType;
      label: string;
      coordinates: LatLngTuple;
      districtId?: string;
      source: PinSource;
    }): PinnedPlace | null => {
      let created: PinnedPlace | null = null;
      setPins((prev) => {
        if (prev.length >= MAX_PINNED_PLACES) return prev;
        const newPin: PinnedPlace = {
          id: createPinId(),
          type: input.type,
          label: input.label.trim() || input.type,
          coordinates: {
            lat: Number(input.coordinates.lat.toFixed(5)),
            lng: Number(input.coordinates.lng.toFixed(5)),
          },
          districtId: input.districtId,
          source: input.source,
          createdAt: Date.now(),
        };
        created = newPin;
        return [...prev, newPin];
      });
      if (created) {
        setActivePinId((created as PinnedPlace).id);
      }
      return created;
    },
    []
  );

  const deletePin = useCallback((id: string) => {
    setPins((prev) => {
      const next = prev.filter((p) => p.id !== id);
      setActivePinId((curr) => {
        if (curr !== id) return curr;
        return next[0]?.id ?? null;
      });
      return next;
    });
  }, []);

  const selectPin = useCallback((id: string | null) => {
    setActivePinId(id);
  }, []);

  return {
    pins,
    activePin,
    activePinId,
    maxPins: MAX_PINNED_PLACES,
    isFull: pins.length >= MAX_PINNED_PLACES,
    addPin,
    deletePin,
    selectPin,
  };
}
