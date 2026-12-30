package com.girma.shop.business.dto;

public class RepairStatsDto {
    private long total;
    private long pending;
    private long diagnosing;
    private long inProgress;
    private long ready;
    private long completed;
    private long cancelled;

    public RepairStatsDto(
            long total,
            long pending,
            long diagnosing,
            long inProgress,
            long ready,
            long completed,
            long cancelled) {
        this.total = total;
        this.pending = pending;
        this.diagnosing = diagnosing;
        this.inProgress = inProgress;
        this.ready = ready;
        this.completed = completed;
        this.cancelled = cancelled;
    }

    public long getTotal() {
        return total;
    }

    public long getPending() {
        return pending;
    }

    public long getDiagnosing() {
        return diagnosing;
    }

    public long getInProgress() {
        return inProgress;
    }

    public long getReady() {
        return ready;
    }

    public long getCompleted() {
        return completed;
    }

    public long getCancelled() {
        return cancelled;
    }
}
