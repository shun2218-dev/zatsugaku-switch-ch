---
# Claude で日本語から翻訳した英語版（AI 翻訳としてそのまま公開される）。人が確かめたら reviewedAt に日付（"2026-10-17" の形）を入れると「確認済み」と出る
reviewedAt: ""
translatedAt: "2026-12-27"
sourceHash: 32e417e9ddca
title: How do the seams on a baseball affect breaking pitches?
answer: The seams change where the air flowing over the ball's surface breaks away from it. When the air separates differently on just one side of the ball, the turbulent air trailing behind it (the wake) shifts off at an angle, creating a force that pushes the ball sideways or downward. This combines with the force from spin, known as the "Magnus effect," to determine how a breaking pitch moves. In calculations by Tokyo Institute of Technology and others, even with the same speed and spin rate, simply changing the orientation of the seams changed the drop at the batter by as much as 19 centimeters.
description: The red seams on a baseball disrupt the airflow and change the shape of the swirling wake behind it, which plays a role in how breaking pitches move. We explain how the seam orientation shifts the wake to create a force on the ball, and how that combines with the force from spin to change the ball's path. Which breaking pitch looks like it moves the most to you?
scenes:
  - text: Those red seams on the surface of a baseball actually influence how the ball breaks.
    alt: A close-up of the seams on a white ball against a calm background
  - text: Even if a ball's surface were perfectly smooth, the air would break away from it partway around, forming swirls behind the ball.
    alt: An illustration of air flowing smoothly around a smooth sphere
  - text: But when there are seams, they disturb the airflow, changing the shape of the swirling air behind the ball.
    alt: Airflow becoming turbulent around a ball with seams
  - text: This change in the direction of the swirls creates a force that pushes the ball, and together with the force from spin, it makes the ball curve or sink.
    alt: A side view of a thrown ball curving along its path
  - text: Even with the same seams, the break changes when the spin speed or direction changes, so pitchers vary their grip to throw different pitches.
    alt: A close-up of just the fingertips gripping a ball, without showing the whole hand
sources:
  - title: フォークボールの落ちる謎をスパコンで解明
    titleEn: Solving the mystery of the forkball's drop with a supercomputer
    publisher: Tokyo Institute of Technology (now Institute of Science Tokyo), 2021
    url: https://www.titech.ac.jp/news/2021/049312
    lang: ja
  - title: Pitched Baseballs and the Seam Shifted Wake
    publisher: Utah State University (master's thesis by Andrew W. Smith), 2020
    url: https://digitalcommons.usu.edu/etd/7903
    lang: en
  - title: "What Is The Hawkeye Spin Data Teaching Us? III: Searching for the Seam-Shifted Wake"
    publisher: University of Illinois (Alan M. Nathan), 2023
    url: https://baseball.physics.illinois.edu/Hawkeye-4S-2S.pdf
    lang: en
  - title: Lift of a Baseball
    publisher: NASA Glenn Research Center
    url: https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-of-a-baseball/
    lang: en
  - title: Drag of a Sphere
    publisher: NASA Glenn Research Center
    url: https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-of-a-sphere/
    lang: en
  - title: 統一試合球に関する規則改正について
    titleEn: On the rule revision regarding the unified official game ball
    publisher: Nippon Professional Baseball (NPB), 2015
    url: https://npb.jp/npb/20150203release.html
    lang: ja
---
### The seams are just 0.9 millimeters high

The seams on a baseball are there to stitch together the leather cover. Under rules announced in 2015 by Nippon Professional Baseball (NPB), Japan's professional league, the standard for official game balls is seams 0.8 centimeters wide and 0.9 millimeters high, with 108 stitches.

That's less than a millimeter tall. Even so, around a fast-moving ball, these tiny ridges change the way the air flows.

### Even a smooth ball leaves swirls behind it

First, imagine a ball with no seams. According to NASA educational materials, air has a slight stickiness (viscosity), so the flow can't follow the ball's surface all the way around and breaks away partway. That separated flow becomes swirls and turbulence behind the ball. This turbulent region is called the **wake**.

Right next to the ball's surface, a thin layer of air called the **boundary layer** forms. NASA explains that on a baseball, the seams stick up out of this layer and disturb the surrounding flow. What's more, the seams aren't evenly arranged over the ball. That makes the airflow around a real baseball very complex.

### Force No. 1: Spin

The long-familiar force behind breaking pitches is the **Magnus effect**. A spinning ball drags the surrounding air along in the direction of its spin. This bends the airflow at an angle, and the ball gets pushed the opposite way.

According to NASA, this force acts at right angles to both the direction the ball is traveling and its spin axis. It's this force that makes a curveball curve.

A fastball is thrown with backspin, rotating from bottom to top. Because it gets an upward force, it drops less than it would under gravity alone. However, NASA notes that this force on a baseball isn't strong enough to overcome the ball's weight. Even if it looks like it "rises," it's actually just dropping less.

### Force No. 2: The seams

Some movement can't be explained by spin alone. Andrew Smith and colleagues at Utah State University studied the airflow around a ball and its motion, using a ball traveling at 90 mph (about 145 km/h) and spinning at 1,200 revolutions per minute.

They found that when the seams land in certain positions, the airflow changes. When more of that change shows up on one side of the ball, the ball moved away from the side with the seam. And this movement was in a different direction from the force created by spin.

This is called the "seam-shifted wake"—that is, a wake that has been shifted by the seams.

In the video, we said that "this change in the direction of the swirls creates a force that pushes the ball." To be a bit more precise, what changes direction isn't each individual swirl, but the entire wake stretching out behind the ball. When the wake shifts to one side, the ball gets pushed to the opposite side.

### Same spin axis, different movement

The effect of the seams shows up in real games, too. University of Illinois physicist Alan Nathan examined Major League Baseball pitch data from 2021.

He compared the **four-seam** pitch, where four seams are visible during each rotation, with the **two-seam** pitch, where two are visible. For right-handed pitcher Kyle Hendricks, his four-seam fastball and his two-seam sinker had the same average speed. The direction of the force from spin differed by only a few degrees.

Yet the movement at right angles to the spin force was 2.2 inches (about 6 cm) for the fastball and 9.4 inches (about 24 cm) for the sinker. Nathan concluded that what makes the two pitches move in different directions isn't the spin axis but the effect of the seams.

When a pitcher changes their grip, it changes not just how their fingers sit on the ball but also the orientation of the seams as the ball flies. That's another reason why changing grips lets pitchers throw different pitches.

### The seams are also key to the mystery of the forkball's drop

A forkball also flies with backspin, so it should, in principle, get an upward force. Why it barely lifts at all and instead drops was long a mystery.

In 2021, a team including Tokyo Institute of Technology published results from supercomputer calculations that included the shape of the seams. With a slowly spinning two-seam forkball, a downward force acted when the seams were within a certain range of angles. Because it's the opposite of the usual Magnus effect, this is called the **negative Magnus effect**. A four-seam pitch with the same speed and spin rate didn't produce this force.

Comparing pitches at about 150 km/h and 1,100 revolutions per minute, the drop at the batter differed by as much as 19 centimeters. The only difference was the orientation of the seams.

These are calculated results; they don't mean every pitcher's forkball drops by the same amount. If the speed, spin rate or spin axis changes, the movement changes too.

### Related reading

- [Why do soccer balls have a pattern of pentagons and hexagons?](/trivia/iZUFamkQQ0I/)
- [Why are the two sides of a table tennis paddle different colors?](/trivia/xsv9Yo1ykUM/)
- [Why do airplanes shake when they fly through clouds?](/trivia/2K-M8wQeugs/)
