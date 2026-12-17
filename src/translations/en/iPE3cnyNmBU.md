---
# Claude で日本語から翻訳した英語版（AI 翻訳としてそのまま公開される）。人が確かめたら reviewedAt に日付（"2026-10-17" の形）を入れると「確認済み」と出る
reviewedAt: ""
translatedAt: "2026-12-18"
sourceHash: 07d0774af798
title: Why do railroad crossing signals start ringing before the train arrives?
answer: Most railroad crossings send electricity through the rails to detect when a train reaches a set point some distance before the crossing. When a train's wheels and axles connect the left and right rails, the flow of electricity changes, and that signal automatically sets off the alarm. Japan's national standard makes 30 seconds the norm from when the alarm starts to when the train arrives, with a minimum of 20 seconds. That's why the bells start ringing before you can even see the train.
description: Most railroad crossing alarms detect trains by sensing changes in the electricity running through the tracks, so they start ringing while the train is still far away. The track is divided into sections, and a device senses the moment a train's wheels enter one. Here's the clever system hidden in an everyday railroad crossing.
scenes:
  - text: The standard is for a crossing alarm to start ringing about 30 seconds before the train arrives.
    alt: An evening scene of crossing warning lights starting to flash, with the train still just a small shape in the distance
  - text: At most crossings, electricity runs through the rails to detect when a train's wheels enter a section of track before the crossing.
    alt: A simple illustration of electricity flowing through the rails and wheels entering a track section
  - text: The track is divided into sections, and when the wheels and axle electrically connect the left and right rails, the flow of electricity changes.
    alt: A close-up of a simple stretch of track showing how it's divided into sections
  - text: A device senses that change, and in most cases automatically sets off the alarm once the train reaches a set point before the crossing.
    alt: A crossing alarm activating at a calm residential crossing at dusk
  - text: That's how crossings can safely warn you while the train is still far away.
    alt: "Final shot: the crossing gate comes down as a train approaches"
sources:
  - title: 鉄道に関する技術上の基準を定める省令等の解釈基準
    titleEn: Interpretive Standards for the Ministerial Ordinance on Technical Standards for Railways
    publisher: Ministry of Land, Infrastructure, Transport and Tourism (Japan), 2024
    url: https://www.mlit.go.jp/common/001968198.pdf
    lang: ja
  - title: 交通システムとセンサ
    titleEn: Transportation Systems and Sensors
    publisher: The Journal of the Institute of Electrical Engineers of Japan, Vol. 102, No. 5 (Etsuo Morita), 1982
    url: https://www.jstage.jst.go.jp/article/ieejjournal1888/102/5/102_5_399/_pdf/-char/ja
    lang: ja
  - title: 軌道回路の発展とノイズ対策技術の動向
    titleEn: The Development of Track Circuits and Trends in Noise Countermeasure Technology
    publisher: Journal of the Reliability Engineering Association of Japan, Vol. 46, No. 6 (Mizuki Osugi et al.), 2024
    url: https://www.jstage.jst.go.jp/article/reajshinrai/46/6/46_271/_pdf
    lang: ja
  - title: 踏切道の安全確保に関する行政評価・監視 資料編
    titleEn: "Administrative Evaluation and Monitoring of Safety at Railroad Crossings: Reference Materials"
    publisher: Ministry of Internal Affairs and Communications (Japan)
    url: https://www.soumu.go.jp/main_content/000779951.pdf
    lang: ja
---
### About 30 seconds from the first ring to the train's arrival

When a crossing alarm starts ringing, the train takes a while to show up. That's not a coincidence. It's set that way by national standards.

Japan's Ministry of Land, Infrastructure, Transport and Tourism lays out how crossing alarms should work in its "Interpretive Standards for the Ministerial Ordinance on Technical Standards for Railways." According to it, the alarm starts ringing **automatically** when a train approaches. The time from when the warning begins to when the train reaches the crossing is set at "30 seconds as the standard," and it must be "20 seconds or more."

There are rules for the gate, too (the yellow-and-black bar that blocks the road). From the first ring until the bar is fully down, the standard is 15 seconds, with a minimum of 10. From when the bar is fully down until the train arrives, the standard is 20 seconds, with a minimum of 15.

If the bar came down the moment the alarm started, people and cars still crossing could get trapped. So the crossing first warns with sound and lights, gives everyone time to finish crossing, and only then lowers the bar. Because of this sequence, the alarm has to start ringing well before the train gets there.

### To ring 30 seconds early, you have to spot the train far away

To ring 30 seconds ahead, the system has to detect the train while it's still at the spot it'll be 30 seconds before arriving.

For example, a train going 100 km/h (about 62 mph) travels about 28 meters per second. In 30 seconds, that's about 830 meters. That's way off in the distance, barely visible, if at all, from where you're standing at the crossing.

So railways designate a point well before the crossing as the place where "if a train gets here, start the alarm." What tells the system a train has reached that point is electricity running through the rails.

### Running electricity through the rails, and letting the wheels "connect" them

The heart of the train-detection system is the **track circuit**, a setup that uses the rails themselves as a path for electricity.

According to an explainer in the Journal of the Reliability Engineering Association of Japan, a track circuit uses the two rails as part of an electrical circuit. At intervals, the track is divided by **rail insulation**, parts that don't conduct electricity. Electricity is sent from one end of each section and received at the other end.

So what happens when a train enters? The train's wheels and the **axle** that connects the left and right wheels are made of steel. Because the axle connects the two rails, the electricity takes a shortcut through the axle and no longer reaches the far end. This shortcut is called a **short circuit**.

The receiving device notices the electricity has stopped arriving and concludes, "There's a train in this section." In the video, we said that "when the wheels and axle electrically connect the left and right rails, the flow of electricity changes." More precisely, the system relies on the electricity no longer getting through.

### A small track circuit just for crossings: the "crossing control unit"

According to a 1982 article in the Journal of the Institute of Electrical Engineers of Japan, crossings used to be monitored in two ways: continuously with a track circuit, or with a device attached at a single point on the rail.

With the track-circuit method, sections that already had track circuits for signals had to be re-divided for the crossing, which made it expensive. Some single-point methods used the bending of the rail to trip a switch. But partly because rails got heavier and train cars got lighter, these worked unreliably and were hard to maintain.

So Japanese National Railways (JNR, Japan's former state-run railway) developed and used a device called a **crossing control unit** (*fumikiri seigyoshi*) that could reliably detect whether a train was present. It turns a short stretch of rail into an electrical path, and when a train's axle short-circuits the rails, it knows a train has arrived. There were four types with different frequencies, used separately for the signal to start the alarm and the signal to stop it.

A 2024 explainer in the Journal of the Reliability Engineering Association of Japan also describes crossing control units as short track circuits "used as the warning start point and end point for crossings." In other words, their job is to detect the train ahead of the crossing and start the alarm, then stop it once the train has passed.

### A design that assumes "there's a train" even when something breaks

Track circuits are built around an important safety principle.

According to the Journal of the Reliability Engineering Association of Japan explainer, when no train is present, electricity flows constantly, keeping a relay (an electrically operated switch) on the receiving end energized. When a train arrives and the electricity stops getting through, the relay drops, and the system concludes, "There's a train."

So what if the power goes out, or a rail or cable breaks? The electricity stops getting through, so the relay drops just the same. In other words, even when something fails, the system decides "there's a train" and errs on the side of safety.

This "electricity normally keeps flowing" approach is called a **closed-circuit system**. The ministry's interpretive standards also require crossing alarms and gates to use a "continuous closed-circuit system" or a method with equal or better performance. It's a design that makes it unlikely for a fault to go unnoticed and the alarm to stay silent when a train comes.

### The problem of waiting times that vary by train

Starting the alarm at a fixed point ahead of the crossing has a weakness, though.

If there's only one fixed starting point, it has to be far enough out to give even the fastest trains at least 20 seconds. That means when a slow train passes that point, it takes much longer than 30 seconds to reach the crossing. Meanwhile, people and cars are stuck waiting.

The ministry's interpretive standards say the time from first ring to arrival should "not differ greatly" from train to train, and they also set standards for a **crossing warning time control device**, which identifies the type and speed of each train and adjusts when the alarm starts.

Japan's national Fundamental Traffic Safety Program, included in materials from the Ministry of Internal Affairs and Communications, also states that at crossings with heavy train traffic, where warning times vary by train type, such devices will be installed as needed, to keep crossings closed for as short a time as possible.

Crossings that ring while the train is still far away are designed to give people the time they need to stay safe, while also using clever tricks to keep the wait as short as possible.

### You might also like

- [The order of traffic light colors is actually set by law](/trivia/55ldyUTDMTU/)
- [Why don't birds on power lines get electrocuted?](/trivia/U8UDeS3C2qU/)
- [How do automatic doors open just because someone walks up?](/trivia/WF3JYHzUGMI/)
