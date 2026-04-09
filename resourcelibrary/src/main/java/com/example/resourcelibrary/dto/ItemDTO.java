package com.example.resourcelibrary.dto;

public class ItemDTO {

    private Long id;
    private String name;
    private String status;
    private int usageCount;

    private String ownerName;
    private String borrowerName;

    public ItemDTO(Long id, String name, String status, int usageCount,
                   String ownerName, String borrowerName) {
        this.id = id;
        this.name = name;
        this.status = status;
        this.usageCount = usageCount;
        this.ownerName = ownerName;
        this.borrowerName = borrowerName;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getStatus() { return status; }
    public int getUsageCount() { return usageCount; }
    public String getOwnerName() { return ownerName; }
    public String getBorrowerName() { return borrowerName; }
}