"""
Publication-ready training curves for Arecanut Disease Detection Model.
MobileNetV2 Transfer Learning — 9-Class Classification.
Style: IEEE / academic research paper standard.
"""

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import matplotlib.ticker as mticker
import numpy as np

# ── Data from training logs (verified) ─────────────────────────────────────────
# Epoch 20 excluded — incomplete (97/277 steps)
epochs = list(range(1, 20))

train_acc = [
    # Phase 1: Head training, base frozen, lr=1e-3
    0.8146, 0.9611, 0.9672, 0.9750, 0.9828, 0.9808, 0.9865, 0.9859,
    # Phase 2: Fine-tuning from layer 134
    0.9647, 0.9891, 0.9899, 0.9923, 0.9962, 0.9922, 0.9996, 0.9992,
    0.9997, 0.9985, 0.9998,
]
train_loss = [
    0.5724, 0.1141, 0.0885, 0.0681, 0.0533, 0.0510, 0.0387, 0.0422,
    0.1090, 0.0315, 0.0270, 0.0220, 0.0108, 0.0251, 0.0027, 0.0041,
    0.0015, 0.0055, 0.0012,
]
val_acc = [
    0.9756, 0.9842, 0.9892, 0.9901, 0.9946, 0.9977, 0.9982, 0.9932,
    0.9905, 0.9986, 1.0000, 0.9986, 0.9973, 0.9950, 1.0000, 0.9995,
    0.9986, 0.9995, 0.9995,
]
val_loss = [
    0.0810, 0.0411, 0.0355, 0.0282, 0.0144, 0.0101, 0.0091, 0.0164,
    0.0302, 0.0074, 0.0012, 0.0027, 0.0060, 0.0094, 7.6289e-04, 0.0011,
    0.0029, 0.0027, 5.412e-04,
]
learning_rate = [
    1e-3, 1e-3, 1e-3, 1e-3, 1e-3, 1e-3, 1e-3, 1e-3,
    1e-4, 1e-4, 1e-4, 1e-4, 1e-4, 1e-4, 5e-5, 5e-5,
    5e-5, 5e-5, 2.5e-5,
]

# ── Paper style configuration ──────────────────────────────────────────────────
plt.rcParams.update({
    "font.family": "serif",
    "font.serif": ["Times New Roman", "DejaVu Serif", "Times"],
    "font.size": 11,
    "axes.labelsize": 12,
    "axes.titlesize": 13,
    "legend.fontsize": 10,
    "xtick.labelsize": 10,
    "ytick.labelsize": 10,
    "figure.dpi": 300,
    "savefig.dpi": 300,
    "axes.linewidth": 0.8,
    "lines.linewidth": 1.5,
    "lines.markersize": 5,
    "grid.alpha": 0.3,
    "grid.linewidth": 0.5,
})

BASE_DIR = "/run/media/Rune/New Volume/miniproject/mini_project_frontend/model side"

# ══════════════════════════════════════════════════════════════════════════════
# Figure 1: Training and Validation Accuracy
# ══════════════════════════════════════════════════════════════════════════════
fig1, ax1 = plt.subplots(figsize=(5.5, 4))

ax1.plot(epochs, [a * 100 for a in train_acc], "-o", color="black",
         markersize=4, label="Training Accuracy")
ax1.plot(epochs, [a * 100 for a in val_acc], "--s", color="gray",
         markersize=4, label="Validation Accuracy")

# Phase boundary
ax1.axvline(x=8.5, ls=":", color="black", alpha=0.5, lw=0.8)
ax1.text(4.5, 79.5, "Phase I\n(Head Training)", ha="center", fontsize=9, style="italic")
ax1.text(14, 79.5, "Phase II\n(Fine-Tuning)", ha="center", fontsize=9, style="italic")

ax1.set_xlabel("Epoch")
ax1.set_ylabel("Accuracy (%)")
ax1.set_ylim(78, 101)
ax1.set_xlim(0.5, 19.5)
ax1.set_xticks(range(1, 20, 2))
ax1.legend(loc="lower right", frameon=True, edgecolor="black", fancybox=False)
ax1.grid(True, linestyle="--", alpha=0.3)

fig1.tight_layout()
path1 = f"{BASE_DIR}/fig_accuracy.png"
fig1.savefig(path1, bbox_inches="tight", facecolor="white")
fig1.savefig(path1.replace(".png", ".pdf"), bbox_inches="tight", facecolor="white")
plt.close(fig1)
print(f"✅ {path1}")

# ══════════════════════════════════════════════════════════════════════════════
# Figure 2: Training and Validation Loss
# ══════════════════════════════════════════════════════════════════════════════
fig2, ax2 = plt.subplots(figsize=(5.5, 4))

ax2.plot(epochs, train_loss, "-o", color="black",
         markersize=4, label="Training Loss")
ax2.plot(epochs, val_loss, "--s", color="gray",
         markersize=4, label="Validation Loss")

ax2.axvline(x=8.5, ls=":", color="black", alpha=0.5, lw=0.8)
ax2.text(4.5, 0.55, "Phase I\n(Head Training)", ha="center", fontsize=9, style="italic")
ax2.text(14, 0.55, "Phase II\n(Fine-Tuning)", ha="center", fontsize=9, style="italic")

ax2.set_xlabel("Epoch")
ax2.set_ylabel("Loss")
ax2.set_xlim(0.5, 19.5)
ax2.set_xticks(range(1, 20, 2))
ax2.legend(loc="upper right", frameon=True, edgecolor="black", fancybox=False)
ax2.grid(True, linestyle="--", alpha=0.3)

fig2.tight_layout()
path2 = f"{BASE_DIR}/fig_loss.png"
fig2.savefig(path2, bbox_inches="tight", facecolor="white")
fig2.savefig(path2.replace(".png", ".pdf"), bbox_inches="tight", facecolor="white")
plt.close(fig2)
print(f"✅ {path2}")

# ══════════════════════════════════════════════════════════════════════════════
# Figure 3: Learning Rate Schedule
# ══════════════════════════════════════════════════════════════════════════════
fig3, ax3 = plt.subplots(figsize=(5.5, 3.5))

ax3.step(epochs, learning_rate, "-", color="black", where="mid", lw=1.5)
ax3.plot(epochs, learning_rate, "o", color="black", markersize=3)

ax3.axvline(x=8.5, ls=":", color="black", alpha=0.5, lw=0.8)
ax3.set_xlabel("Epoch")
ax3.set_ylabel("Learning Rate")
ax3.set_yscale("log")
ax3.set_xlim(0.5, 19.5)
ax3.set_xticks(range(1, 20, 2))
ax3.yaxis.set_major_formatter(mticker.FormatStrFormatter("%.0e"))
ax3.grid(True, linestyle="--", alpha=0.3)

# Annotate the reductions
ax3.annotate("ReduceLROnPlateau", xy=(14.5, 5e-5),
             xytext=(11, 3.5e-4),
             arrowprops=dict(arrowstyle="->", color="black", lw=0.8),
             fontsize=8, ha="center")
ax3.annotate("ReduceLROnPlateau", xy=(18.5, 2.5e-5),
             xytext=(17, 2e-4),
             arrowprops=dict(arrowstyle="->", color="black", lw=0.8),
             fontsize=8, ha="center")

fig3.tight_layout()
path3 = f"{BASE_DIR}/fig_lr_schedule.png"
fig3.savefig(path3, bbox_inches="tight", facecolor="white")
fig3.savefig(path3.replace(".png", ".pdf"), bbox_inches="tight", facecolor="white")
plt.close(fig3)
print(f"✅ {path3}")

# ══════════════════════════════════════════════════════════════════════════════
# Figure 4: Combined 2-panel (Accuracy + Loss) — most common for papers
# ══════════════════════════════════════════════════════════════════════════════
fig4, (ax4a, ax4b) = plt.subplots(1, 2, figsize=(10, 3.8))

# (a) Accuracy
ax4a.plot(epochs, [a * 100 for a in train_acc], "-o", color="black",
          markersize=3.5, label="Training")
ax4a.plot(epochs, [a * 100 for a in val_acc], "--s", color="gray",
          markersize=3.5, label="Validation")
ax4a.axvline(x=8.5, ls=":", color="black", alpha=0.4, lw=0.8)
ax4a.set_xlabel("Epoch")
ax4a.set_ylabel("Accuracy (%)")
ax4a.set_ylim(78, 101)
ax4a.set_xlim(0.5, 19.5)
ax4a.set_xticks(range(1, 20, 2))
ax4a.legend(loc="lower right", frameon=True, edgecolor="black", fancybox=False)
ax4a.grid(True, linestyle="--", alpha=0.3)
ax4a.set_title("(a)", loc="left", fontweight="bold")

# (b) Loss
ax4b.plot(epochs, train_loss, "-o", color="black",
          markersize=3.5, label="Training")
ax4b.plot(epochs, val_loss, "--s", color="gray",
          markersize=3.5, label="Validation")
ax4b.axvline(x=8.5, ls=":", color="black", alpha=0.4, lw=0.8)
ax4b.set_xlabel("Epoch")
ax4b.set_ylabel("Loss")
ax4b.set_xlim(0.5, 19.5)
ax4b.set_xticks(range(1, 20, 2))
ax4b.legend(loc="upper right", frameon=True, edgecolor="black", fancybox=False)
ax4b.grid(True, linestyle="--", alpha=0.3)
ax4b.set_title("(b)", loc="left", fontweight="bold")

fig4.tight_layout()
path4 = f"{BASE_DIR}/fig_combined.png"
fig4.savefig(path4, bbox_inches="tight", facecolor="white")
fig4.savefig(path4.replace(".png", ".pdf"), bbox_inches="tight", facecolor="white")
plt.close(fig4)
print(f"✅ {path4}")

print("\n📄 All figures saved as both .png (300 DPI) and .pdf (vector).")
print("   Use the .pdf versions for LaTeX/paper submissions.")
