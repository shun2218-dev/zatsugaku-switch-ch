---
# Claude で日本語から翻訳した英語版（AI 翻訳としてそのまま公開される）。人が確かめたら reviewedAt に日付（"2026-10-17" の形）を入れると「確認済み」と出る
reviewedAt: ""
translatedAt: "2026-12-26"
sourceHash: c37a4ff76af1
title: How do automatic ticket gates let you through in an instant?
answer: According to papers written by JR East engineers, Suica ticket gates are designed to finish "presence check," "authentication," "reading," "decision," "writing," and "verification" during the roughly 0.2 seconds the card is near the reader. Because of that, the wireless exchange between the card and the gate had to fit within 0.1 seconds. To buy extra time despite everyone's different way of holding up their card, a usage style called "Touch & Go" was devised, and part of the fare calculation is done in advance at entry to shorten processing at the exit. Magnetic tickets take about 0.7 seconds to process, but the gate uses the time you spend walking along the roughly 1.15 m passage from the ticket slot to the exit slot, so you can pass without stopping.
description: Automatic ticket gates let IC cards through in an instant because everything from reading to decision to writing is done in the roughly 0.2 seconds after you tap. Magnetic tickets take a bit longer to process, so the gate uses the length of its passage to let you walk through without stopping. Have you ever noticed anything when passing through the gates at your station?
scenes:
  - text: When you tap an IC card on a ticket gate, the exchange between the card and the gate is designed to finish in about 0.2 seconds.
    alt: Close-up of a hand tapping an IC card on a station's automatic ticket gate, with the passage in the background blurred
  - text: In that short moment, the gate checks whether the card is genuine and reads its balance and data.
    alt: Image of light spreading out from the card reader, abstract ripples
  - text: It then decides whether you can pass, writes the needed data to the card, and even checks that the data was written correctly.
    alt: Image of the gate's interior, an abstract picture of gear and IC chip silhouettes moving in sync
  - text: All of this finishes in such a short time that you can just keep walking without stopping.
    alt: Silhouette of a person from behind walking through the gate, with a sense of walking speed
  - text: Magnetic tickets, on the other hand, take a little longer to process, so the gate uses the length of its passage to keep up.
    alt: Side view of a gate passage showing a magnetic ticket being drawn into the gate and coming out of the exit slot at the far end
sources:
  - title: 非接触ICカード・Suica出改札システムの導入
    titleEn: Introduction of the Contactless IC Card Suica Fare Collection System
    publisher: The Institute of Electrical Engineers of Japan, IEEJ Transactions on Sensors and Micromachines Vol. 123, No. 8 (J-STAGE), 2003
    url: https://www.jstage.jst.go.jp/article/ieejsmas/123/8/123_8_271/_pdf
    lang: ja
  - title: 自律分散型IC乗車券システム“Suica”の開発と導入
    titleEn: Development and Introduction of the Autonomous Decentralized IC Ticket System "Suica"
    publisher: The Institute of Electronics, Information and Communication Engineers (IEICE), IEICE Communications Society Magazine No. 53 (J-STAGE), 2020
    url: https://www.jstage.jst.go.jp/article/bplus/14/1/14_60/_pdf
    lang: ja
  - title: Suicaシステムの概要
    titleEn: Overview of the Suica System
    publisher: The Institute of Electrical Installation Engineers of Japan, Journal Vol. 31, No. 6 (J-STAGE), 2011
    url: https://www.jstage.jst.go.jp/article/ieiej/31/6/31_408/_pdf
    lang: ja
---
### 0.2 seconds is "the time the card is within range"

The numbers in this article are based on three papers and explanatory articles written by JR East engineers for academic society journals. Other railway companies' ticket gates may not work the same way, so here we present this as an example of JR East's Suica (JR East's rechargeable IC transit card).

When you tap a Suica on a ticket gate, the card communicates with the gate's **reader** (the **reader/writer**, the part that exchanges data with the card by radio waves). According to a paper published by the Institute of Electrical Engineers of Japan, communication is possible within a dome-shaped area, like an upside-down bowl, with a radius of about 10 cm above the reader.

Tests during development showed that for the fastest people walking through, the card stays in this area for only about 0.2 seconds. So the goal became finishing the gate's processing in about 0.2 seconds.

In the video, we said that "the exchange between the card and the gate finishes in about 0.2 seconds." Strictly speaking, 0.2 seconds is the total time, including processing inside the gate. Since processing inside the gate also takes time, the time available for communication between the card and the reader was 0.1 seconds or less.

### Six things done within 0.2 seconds

The paper lists, in order, the processing the gate performs in this short time.

1. **Presence check**: Confirm that a card is within range of the radio waves
2. **Authentication**: Confirm that it's a valid card that may be processed
3. **Reading**: Read the data stored on the card
4. **Decision**: Decide whether to let the person through
5. **Writing**: Write the necessary data to the card
6. **Verification**: Check once more that the data was written correctly

According to an explanatory article in the Journal of the Institute of Electrical Installation Engineers of Japan, a Suica contains an **IC chip** (a tiny computer) and a spiral-shaped **antenna**. The card has no battery. The antenna picks up the radio waves emitted by the gate and generates electricity, which powers the card. The antenna handles both communication and power generation.

### From "hold it up" to "Touch & Go"

JR East ran tests in 1994, 1995, and 1997, three times in all, with employees using cards at actual stations.

In the first test, the communication speed was a slow 70 kilobits per second, and the rate at which people were stopped and couldn't get through was more than 20 times that of magnetic tickets. In the second test, the speed was raised to 250 kilobits per second, but the rate was still about 4 times higher. The cards back then had batteries, and battery life was also a problem.

The hard part was that radio waves are invisible. When people were told to "hold your card up," everyone held it differently. The solution was **Touch & Go**: a way of using the card in which you move it in a "V" shape so it lightly touches the reader.

After switching to Touch & Go, the card stayed within communication range for about 0.5 seconds on average. That gave plenty of room for the 0.2-second processing time. In the third test, the rate of people being stopped dropped to about the same level as magnetic tickets. The paper's author writes that they made up for what the technology lacked through how the card is used.

### Another reason speed matters

Communication speed isn't only about letting people through faster.

Sometimes the card's contents are rewritten, but the card leaves the range before the result reaches the gate. The paper calls this **data dropout**. The card's records and the station computer's records then no longer match, which causes all sorts of problems. The faster the communication, the less likely data dropout is. That's why communication speed was treated as a key performance factor, alongside communication range and processing time.

### The gate doesn't check with headquarters every time

Station ticket gates don't ask a faraway computer "Can I let this card through?" every time someone taps.

According to an article in the IEICE Communications Society Magazine, the Suica system is an **autonomous decentralized system** (a setup where the whole system doesn't stop even if one part does), in which the cards, gates and other machines, each station's server, and the central server each make their own decisions. Cards and gates exchange data on a 0.1-second scale. Gates and station servers sync on an hourly basis, and station servers and the central server once a day. Because the gates hold a certain amount of data themselves, they can make decisions on the spot.

There's a clever trick in fare calculation, too. In complicated cases, such as boarding outside the section covered by your commuter pass and getting off outside it, calculating everything at the exit gate alone would take too long. So at entry, the gate writes to the card the station within the commuter-pass section closest to where you boarded, along with the fare to that station. At the exit, the gate uses that information to pick the cheapest fare. The Institute of Electrical Engineers of Japan paper calls this the **provisional settlement station method**.

### Magnetic tickets keep up using "the length of the passage"

Magnetic ticket gates perform "reading," "decision," "writing," and "verification" while mechanically carrying the ticket through the machine. According to the Institute of Electrical Engineers of Japan paper, this processing takes about 0.7 seconds.

You can still walk through without stopping because the distance from the slot where you insert the ticket to the slot where it comes out is about 1.15 m. While the ticket is being carried through the machine, you're walking along the passage. The gate uses that walking time for processing. The IEICE Communications Society Magazine article states that the walking speed through the gate is 1.0 m per second.

With an IC card, the card isn't inserted into the machine; it moves along in the person's hand. So everything had to be finished in the brief moment the card is near the reader. Magnetic tickets and IC cards achieve the same "walk through without stopping" in completely different ways.

### Related reads

- [Why do railroad crossings start ringing before the train arrives?](/trivia/iPE3cnyNmBU/)
- [Why do automatic doors open just when someone approaches?](/trivia/WF3JYHzUGMI/)
- [Did you know the lines and dots on tactile paving mean different things?](/trivia/nanpNlBtQNM/)
