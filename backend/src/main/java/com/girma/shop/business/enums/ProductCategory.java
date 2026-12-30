package com.girma.shop.business.enums;

public enum ProductCategory {
    CHARGER("ቻርጀር"),
    CABLE("ገመድ"),
    REMOTE("ሪሞት"),
    SPEAKER("ስፒከር"),
    RADIO("ሬዲዮ"),
    DECODER("ዲኮደር"),
    EARPHONE("ኢርፎን"),
    ACCESSORY("ሌላ መለዋወጫ");

    private final String label;

    ProductCategory(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
