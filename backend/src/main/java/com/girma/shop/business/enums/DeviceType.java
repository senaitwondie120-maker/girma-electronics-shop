package com.girma.shop.business.enums;

public enum DeviceType {
    TV("ቴሌቪዥን"),
    PHONE("ስልክ"),
    RADIO_SPEAKER("ሬዲዮ / ስፒከር"),
    DECODER("ዲኮደር"),
    OTHER("ሌላ");

    private final String label;

    DeviceType(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }

    public static DeviceType fromValue(String value) {
        if (value == null || value.isBlank()) {
            return OTHER;
        }
        String normalized = value.trim();
        for (DeviceType type : values()) {
            if (type.name().equalsIgnoreCase(normalized) || type.label.equals(normalized)) {
                return type;
            }
        }
        return OTHER;
    }
}
