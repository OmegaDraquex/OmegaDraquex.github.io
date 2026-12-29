---
layout: post
title: HP Prime G2 USB HID CLI & MCP Server
description: Reverse-engineered HP Prime G2 USB HID Protocol V3 CLI, 12-digit BCD PPL runner/linter, backup tool, and stdio MCP server published on PyPI.
card_image: /assets/hp1.jpg
card_thumb: /assets/thumbs/hp-prime-g2-cli.webp
order: 2
featured: true
skills:
  - USB HID Protocol V3
  - Python / PyPI
  - MCP Server & PPL Linter
repos:
  - label: View on GitHub
    url: https://github.com/OmegaDraquex/hp-prime-g2-cli
    icon: github
  - label: PyPI Package
    url: https://pypi.org/project/hp-prime-g2-cli/
    icon: package
---

## Overview

While putting the video side of my [HP Prime G2 FPGA Video Interface](/projects/hp-prime-fpga-rig/) on hold, I went after the USB side of the calculator. The long-term goal is a PC driving the Prime directly, and moving programs on and off the calculator normally means using HP's Connectivity Kit software. I wanted a cross-platform, command-line way to do it without touching HP's GUI.

I ran multiple rounds of USB packet captures between the Prime G2 and Connectivity Kit (version 2.4.2) using Wireshark with USBPcap, and had Google Antigravity decode the calculator's USB HID Protocol V3 framing from those captures. An older version of the Prime's USB protocol was reverse engineered around 2013 for the original calculator, but HP changed the protocol in later firmware and the current version is sparsely documented. What existed was mostly scattered across other people's code rather than a written spec, so this project documents and implements the current protocol cleanly.

## What It Does

- **Direct USB HID Protocol V3 (`VID=0x03F0`, `PID=0x2441`):** Cross-platform Windows, Linux, and macOS transfers over `hidapi` with 1024-byte HID interrupt framing, multi-chunk transfers, ACK/heartbeat handling, CRC-16/XMODEM checksums, and recovery-mode detection.
- **Safe Transfers & Full Backups:** Send PPL programs to hardware with `0xF9` read-back verification (`hpprime send --lint --verify --eval`), pull programs off the device, and generate SHA-256 verified ZIP backups of programs, apps, matrices, lists, and notes.
- **Offline 12-Digit BCD PPL Runner & Linter:** Lint, parse-check, and run PPL scripts locally without connecting a physical calculator.
- **Zero-Dependency stdio MCP Server & Virtual Calculator Driver:** Exposes these tools directly to LLM agents so they can write, test, and verify calculator programs iteratively. Early agent runs typed 1,000+ line programs character by character into the Virtual Calculator, taking several minutes per iteration; investigating a direct transfer method cut that down to about one second.

## Notes on the Workflow

In the interest of the same honesty as the [FPGA video write-up](/projects/hp-prime-fpga-rig/): I collected the Wireshark/USBPcap packet captures across several iterations and directed the testing on real hardware, while Google Antigravity decoded the protocol framing from those captures and wrote the Python CLI, parser, and packaging. The part I cared about was getting a fast, reliable workflow to write and test programs on real calculator hardware.

You can install it directly via `pipx install hp-prime-g2-cli` or inspect the protocol notes and source on [GitHub](https://github.com/OmegaDraquex/hp-prime-g2-cli).
