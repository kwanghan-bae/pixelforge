# Rust Dual Target Implementation Plan (Plan 4 of 5)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Restructure existing Rust mask-processor into a Cargo workspace with separate core/napi/wasm crates, enabling dual-target builds (WASM for browser, NAPI for CLI).

**Architecture:** Cargo workspace at `packages/rust-core/` with 3 crates: `core` (pure algorithms, no FFI deps), `napi` (thin NAPI wrappers), `wasm` (thin wasm-bindgen wrappers). Core logic is shared, bindings are separate.

**Tech Stack:** Rust, napi-rs, wasm-bindgen, wasm-pack, Cargo workspace

**Depends on:** Plan 1 (Core interfaces define INativeCore)
**Source:** Existing code at `tools/mask-processor/src/` (1,932 lines, 14 files)

---

### Task 1: Cargo Workspace + Core Crate

**Files:**
- Create: `packages/rust-core/Cargo.toml` (workspace root)
- Create: `packages/rust-core/crates/core/Cargo.toml`
- Create: `packages/rust-core/crates/core/src/lib.rs`
- Copy & adapt: all pure logic files from `tools/mask-processor/src/` (strip NAPI deps)

- [ ] **Step 1: Create workspace Cargo.toml**

```toml
# packages/rust-core/Cargo.toml
[workspace]
members = ["crates/core", "crates/napi", "crates/wasm"]
resolver = "2"
```

- [ ] **Step 2: Create core crate Cargo.toml**

```toml
# packages/rust-core/crates/core/Cargo.toml
[package]
name = "unipixel-core"
version = "3.0.0"
edition = "2021"

[dependencies]
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
```

- [ ] **Step 3: Copy pure logic files**

Copy these files from `tools/mask-processor/src/` to `packages/rust-core/crates/core/src/`:
- `drawing.rs`, `render.rs`, `noise.rs`, `terrain.rs`, `nature.rs`
- `architecture.rs`, `processor.rs`, `image_proc.rs`, `textures.rs`
- `utils.rs`, `rng.rs`, `entity.rs`, `item.rs`

In each file, remove any `use napi::*` or `#[napi]` attributes. These files should only use standard Rust + serde.

- [ ] **Step 4: Create core lib.rs**

```rust
// packages/rust-core/crates/core/src/lib.rs
pub mod drawing;
pub mod render;
pub mod noise;
pub mod terrain;
pub mod nature;
pub mod architecture;
pub mod processor;
pub mod image_proc;
pub mod textures;
pub mod utils;
pub mod rng;
pub mod entity;
pub mod item;
```

- [ ] **Step 5: Verify core builds**

```bash
cd packages/rust-core && cargo build -p unipixel-core
```

- [ ] **Step 6: Commit**

```bash
git add packages/rust-core/
git commit -m "feat(rust): create Cargo workspace with pure core crate"
```

---

### Task 2: NAPI Crate

**Files:**
- Create: `packages/rust-core/crates/napi/Cargo.toml`
- Create: `packages/rust-core/crates/napi/src/lib.rs`
- Create: `packages/rust-core/crates/napi/build.rs`

- [ ] **Step 1: Create NAPI crate Cargo.toml**

```toml
# packages/rust-core/crates/napi/Cargo.toml
[package]
name = "unipixel-napi"
version = "3.0.0"
edition = "2021"

[lib]
crate-type = ["cdylib"]

[dependencies]
unipixel-core = { path = "../core" }
napi = { version = "2.16.1", default-features = false, features = ["napi4", "serde-json"] }
napi-derive = "2.16.1"

[build-dependencies]
napi-build = "2.1.3"
```

- [ ] **Step 2: Create build.rs**

```rust
// packages/rust-core/crates/napi/build.rs
extern crate napi_build;

fn main() {
  napi_build::setup();
}
```

- [ ] **Step 3: Create NAPI wrapper lib.rs**

Extract the `#[napi]` function wrappers from the old `tools/mask-processor/src/lib.rs`. Each wrapper calls into `unipixel_core::` module functions. Keep the same function signatures for backward compatibility.

- [ ] **Step 4: Verify NAPI builds**

```bash
cd packages/rust-core && cargo build -p unipixel-napi
```

- [ ] **Step 5: Commit**

```bash
git add packages/rust-core/crates/napi/
git commit -m "feat(rust): add NAPI crate with thin wrappers over core"
```

---

### Task 3: WASM Crate

**Files:**
- Create: `packages/rust-core/crates/wasm/Cargo.toml`
- Create: `packages/rust-core/crates/wasm/src/lib.rs`

- [ ] **Step 1: Create WASM crate Cargo.toml**

```toml
# packages/rust-core/crates/wasm/Cargo.toml
[package]
name = "unipixel-wasm"
version = "3.0.0"
edition = "2021"

[lib]
crate-type = ["cdylib", "rlib"]

[dependencies]
unipixel-core = { path = "../core" }
wasm-bindgen = "0.2"
js-sys = "0.3"
```

- [ ] **Step 2: Create WASM wrapper lib.rs**

Thin wrappers using `#[wasm_bindgen]` that call `unipixel_core::` functions. Same functions as NAPI but with WASM-compatible types (Vec<u8> instead of Buffer).

Key functions to expose:
- `merge_layers`, `draw_line`, `draw_circle`, `draw_rect`
- `apply_bleed_indices`, `apply_jitter_indices`
- `generate_terrain_tile`, `generate_nature_asset`, `generate_building_asset`

- [ ] **Step 3: Verify WASM builds**

```bash
cd packages/rust-core/crates/wasm && cargo build --target wasm32-unknown-unknown
```

(Requires: `rustup target add wasm32-unknown-unknown`)

- [ ] **Step 4: Commit**

```bash
git add packages/rust-core/crates/wasm/
git commit -m "feat(rust): add WASM crate with wasm-bindgen wrappers"
```

---

### Task 4: Rust Tests + Build Scripts

**Files:**
- Add tests to `packages/rust-core/crates/core/src/` modules
- Create: `packages/rust-core/package.json` (build scripts)

- [ ] **Step 1: Add unit tests to drawing.rs**

Add `#[cfg(test)]` module at bottom of `drawing.rs`:
```rust
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn draw_line_horizontal() {
        let mut buf = vec![0u8; 100];
        draw_line_core(&mut buf, 10, 10, 0, 5, 9, 5, 1);
        for x in 0..10 { assert_eq!(buf[5 * 10 + x], 1); }
    }

    #[test]
    fn draw_rect_fills() {
        let mut buf = vec![0u8; 64];
        draw_rect_core(&mut buf, 8, 8, 2, 2, 4, 4, 5);
        assert_eq!(buf[2 * 8 + 2], 5);
        assert_eq!(buf[5 * 8 + 5], 5);
        assert_eq!(buf[0], 0);
    }

    #[test]
    fn draw_line_clips_oob() {
        let mut buf = vec![0u8; 64];
        draw_line_core(&mut buf, 8, 8, -5, -5, 20, 20, 1);
        assert_eq!(buf.len(), 64);
    }
}
```

- [ ] **Step 2: Add unit tests to noise.rs**

```rust
#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn perlin_returns_bounded_values() {
        let noise = PerlinNoise::new(42);
        for i in 0..100 {
            let val = noise.get(i as f64 * 0.1, i as f64 * 0.1);
            assert!(val >= -1.0 && val <= 1.0, "val={}", val);
        }
    }

    #[test]
    fn perlin_deterministic() {
        let a = PerlinNoise::new(42);
        let b = PerlinNoise::new(42);
        assert_eq!(a.get(1.5, 2.3), b.get(1.5, 2.3));
    }
}
```

- [ ] **Step 3: Run all Rust tests**

```bash
cd packages/rust-core && cargo test
```

- [ ] **Step 4: Create package.json with build scripts**

```json
{
  "name": "@unipixel/rust-core",
  "version": "3.0.0",
  "private": true,
  "scripts": {
    "build:napi": "cd crates/napi && napi build --release",
    "build:wasm": "wasm-pack build crates/wasm --target web --out-dir ../../pkg-wasm",
    "build": "npm run build:napi && npm run build:wasm",
    "test": "cargo test"
  }
}
```

- [ ] **Step 5: Commit**

```bash
git add packages/rust-core/
git commit -m "feat(rust): add unit tests and build scripts for dual-target"
```
