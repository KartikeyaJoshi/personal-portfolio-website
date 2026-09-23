# DESIGN.md

# Portfolio Website — Design System & UI Guidelines

> **IMPORTANT:** This file is the single source of truth for the portfolio UI.
>
> Every component, page, spacing, color and interaction should follow these rules.
>
> **Do NOT redesign components unless explicitly asked.**
>
> Every page must feel like it belongs to the same website.

---

# Overall Design Philosophy

This portfolio should feel:

- Minimal
- Premium
- Editorial
- Calm
- Human
- Soft
- Real

NOT

- Startup SaaS
- Glassmorphism everywhere
- Neon
- Cyberpunk
- AI generated
- Dribbble overload
- Fancy just for the sake of being fancy

The design should feel like it was handcrafted.

Think:

Apple × Linear × Framer × Raycast × Notion

---

# Visual Keywords

Warm

Editorial

Breathing space

Rounded

Soft shadows

Muted colors

Natural lighting

Premium

Clean

Timeless

---

# Color Palette

## Background

Primary Background

```
#F5F2ED
```

Secondary

```
#EFEAE2
```

Card

```
#F9F7F3
```

Hover

```
#ECE7DF
```

---

## Text

Primary

```
#181818
```

Secondary

```
#565656
```

Muted

```
#8A8A8A
```

Border

```
#DDD5CC
```

---

## Accent Color

Deep Forest Green

```
#314F37
```

Hover

```
#3E6245
```

Light Accent

```
#E6EEE7
```

---

## Shadows

Very subtle.

Never heavy.

```
0 8px 40px rgba(0,0,0,.05)
```

Cards

```
0 10px 35px rgba(0,0,0,.04)
```

---

# Border Radius

Buttons

16px

Cards

22px

Inputs

16px

Navbar

999px

Images

28px

Small Tags

999px

---

# Typography

## Heading Font

Playfair Display

Weights

600
700

---

## Body Font

Inter

Weights

400

500

600

---

# Font Sizes

Hero

64px

Page Title

56px

Section Title

18px

Heading

32px

Sub Heading

22px

Body

18px

Small

15px

Caption

13px

---

# Layout

Max Width

```
1440px
```

Container

```
1280px
```

Horizontal Padding

Desktop

48px

Tablet

32px

Mobile

20px

Section Gap

120px

Card Gap

32px

Grid Gap

28px

---

# Navbar (GLOBAL)

The navbar MUST remain IDENTICAL across every page.

Do NOT redesign it.

---

Height

72px

Width

Approximately 660px

Centered

Rounded pill

Soft shadow

---

Contains

Logo (left)

Navigation (center)

Theme Button

GitHub Button

---

Navigation

Home

Projects

Experience

About

Contact

---

Current page

Uses

Dark green text

Small dot underneath

Nothing else.

---

GitHub Button

Always

Dark Green

Rounded Pill

White icon

White text

---

Theme Toggle

Round icon button

Always same size

Always same placement

---

# Logo

Always

Top left

Never moves.

---

# Page Spacing

Every page begins with

Small Label

↓

Large Heading

↓

Description

↓

Content

Exactly like the mockups.

---

# Buttons

Primary

Dark Green

White text

Rounded

Height

56px

Padding

32px

---

Secondary

Transparent

Border

1px solid

Same height

---

Hover

Lift

2px

Slight shadow

---

# Cards

Cards are a huge part of the design.

Rules

Large radius

Soft background

Very subtle border

Soft shadow

Lots of breathing space

Never cluttered

---

Padding

32px

Gap

24px

---

# Tags

Skills

Tech Stack

Filters

etc.

Always

Rounded Pill

Soft background

Small padding

Inter Medium

14px

---

# Images

Rounded

Large

High quality

Never over saturated

Natural lighting

Real photography only

No AI looking portraits.

---

# Icons

Outline Icons

Lucide Icons

Never filled icons

Stroke

1.8

Consistent sizing

---

# Animations

Very subtle.

Framer Motion only.

Avoid over animation.

---

Allowed

Fade

Slide

Scale

Blur reveal

Opacity

Small Y movement

Hover lift

Button hover

Card hover

---

Avoid

Rotate

Bounce

Spin

Elastic

Long animations

Particles

Heavy parallax

---

Transition

```
0.3s ease
```

---

# HOME PAGE

Structure

Hero

↓

Portrait

↓

About Sidebar

↓

CTA Buttons

↓

Social Icons

↓

Scroll Indicator

Must match mockup exactly.

---

# PROJECT PAGE

Layout

Intro

↓

Filter Chips

↓

Project Cards

↓

Footer CTA

Cards

Large preview image

Title

Description

Tech Pills

Arrow

Exactly like mockup.

---

# EXPERIENCE PAGE

Left

Timeline

Right

Technical Skills

↓

Personal Strengths

Timeline

Cards connected vertically

Large spacing

Minimal

Technical Skills

Use technology cards.

NO

Progress bars

NO

Percentages

Every skill should have

Logo

Name

Consistent card

2-column grid

Below it

"What I Bring To The Table"

Exactly like final approved design.

---

# ABOUT PAGE

Large portrait

↓

Introduction

↓

CTA

↓

3 information sections

↓

Bottom CTA

Keep lots of whitespace.

Avoid making it busy.

---

# CONTACT PAGE

Left

Contact cards

Right

Large contact form

Bottom

Social Section

Do not redesign.

Keep exactly like mockup.

---

# Forms

Rounded inputs

16px radius

Soft border

No heavy outlines

Large textarea

Comfortable spacing

---

# Footer CTA Cards

Every page ends with

Wide rounded card

Soft background

Icon

Text

Button

Consistent spacing

---

# Consistency Rules

Every page MUST share

✅ Navbar

✅ Logo placement

✅ Theme Toggle

✅ GitHub Button

✅ Color palette

✅ Typography

✅ Buttons

✅ Border radius

✅ Shadows

✅ Grid

✅ Section spacing

✅ Animation style

✅ Card design

No page should feel like it belongs to another website.

---

# Component Library

These components MUST be reused.

Navigation

Logo

Theme Toggle

GitHub Button

Primary Button

Secondary Button

Section Label

Section Heading

Description Text

Card

Project Card

Timeline Card

Skill Card

Contact Card

Tag

Social Icon Button

Footer CTA

Input

Textarea

Filter Chip

Image Card

Stats Card

---

# Responsive Rules

Desktop

1440+

Tablet

768–1024

Mobile

390–767

Maintain hierarchy.

Never simply shrink desktop.

Re-layout sections.

---

# Accessibility

Minimum contrast AA

Keyboard accessible

Visible focus states

Semantic HTML

Proper headings

Alt text for images

Reduced motion support

---

# Code Guidelines

- Use reusable React components.
- Never duplicate UI.
- Use Tailwind utility classes consistently.
- Extract repeated layouts into shared components.
- Use CSS variables for colors.
- Use responsive utilities (`sm`, `md`, `lg`, `xl`) rather than hard-coded pixel layouts.
- Animations should use Framer Motion and remain subtle.

---

# Things That Must NEVER Happen

❌ Different navbar on different pages

❌ Different button radius

❌ Different shadow style

❌ Different card style

❌ Random colors

❌ AI gradients

❌ Purple glows

❌ Neon

❌ Heavy glassmorphism

❌ Heavy blur backgrounds

❌ Inconsistent spacing

❌ Different icon styles

❌ Random font weights

❌ Busy layouts

❌ Visual noise

---

# Final Goal

The final website should feel like a premium portfolio that could realistically be featured on:

- Awwwards
- CSS Design Awards
- Godly
- Land-book
- Lapa Ninja

without looking experimental or trendy for the sake of trends.

Every interaction should feel intentional, every page should feel cohesive, and the overall experience should communicate craftsmanship, simplicity, and professionalism.