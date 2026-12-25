**v2.2.2:** 🏆 **Leaderboard win prompt** — after a win the game asks if you want to save your score to the leaderboard; Yes lets you fill in your username (prefilled if you have one), saves it and puts you on the board; No thanks and nothing is published. Asked every win, even if you're already on the board. ♟️ **Elo ranking** — you start at 1000 and rated bot games move your Elo (K=32 vs the bot's Elo, draws count); the leaderboard ranks by Elo, wins secondary. Friend games never change Elo. **Rated / Non-rated button** beside Bot Mode / You play (default Rated, remembered): Non-rated = no Elo change, no leaderboard prompt. Lessons, puzzles and the open board are never rated. Leaderboard medals: 👑 1st, 🥈 2nd, 🥉 3rd, 🏆 for the rest.
**v2.2.1:** 📧 Support & Suggest forms also send a backup copy to the PopMash backup folder.
**v2.2.0:** 🎨 **Fill pieces** — new option in Settings → ♞ Pieces. Turn it on and each piece is filled whole with its own colour (pawn green, knight purple, bishop cyan, rook amber, queen rose, king gold); white outline for White, black outline for Black. Default OFF, remembered.

**v2.1.9:** 💡 **All helpers default OFF** — Guide Lines, Legal-move lighting, Piece colors, Arrows / lines, Highlight last move and the Engine bar all start OFF. A one-time reset clears older saved helper choices (including the Engine bar's previous ON default); after that, whatever the player taps is remembered. Starting a lesson still turns Guide Lines ON.

**v2.1.8:** 🛠️ **Blank board fixed** — the Moves helpers summary (v2.1.4) referenced undefined `showPieceColors` instead of `usePieceColors`; `updateToggleButtons()` threw during init before `renderAll()`, so no squares/pieces ever rendered. One-word fix in both files, verified headless (64 squares, 32 pieces).

**v2.1.7:** ♟️ **Pieces always visible + slides removed** — board pieces are now drawn SVG shapes instead of font glyphs (invisible on phones whose font lacks chess glyphs), all 7 piece styles kept. The 8 welcome slides are gone: the top button opens the tutorial video directly, with ‹ Back / Next › jumping between its 8 sections and no timestamp in the video header. First run lands straight on the open board.

**v2.1.6:** 🔊 **Welcome Narrate fixed** — the rebuilt welcome's Narrate button called a missing `start()` function, so tapping it did nothing. Restored the speech starter (reads from the step on screen through the remaining steps at the slower welcome pace, tap again to stop, closing the welcome stops it) with the stall watchdog, in both files.

**v2.1.5:** 👋 **Welcome tutorial rebuilt from scratch** — the old onboarding overlay and injected welcome slides were removed and replaced with one clean 8-step tutorial: Get Started → Bot Mode → Moves, Filter & Guide Lines → Lessons → Puzzles → History & Settings → More → Rules — have fun. It has a progress bar, ‹ Back / Next › arrows, swipe and dots, Skip, 🔊 Narrate from the current step, and the optional tutorial video only at the end. The tutorial video was also rebuilt to match the new 8 steps and current Bot Mode / combined Moves button, quicker at **2:52** (was 3:04). No White/Black buttons inside the welcome; first run still lands on the open board, replaying never resets a game, and room invites skip it.

**v2.1.4:** 💡 **Guide Lines + Moves + Filter in one button** — the 💡 Moves bar, the Filter Piece row and the Guide Lines toggle are now together inside one **💡 Moves · Filter · Guide Lines** button above the board, collapsed until tapped (▸/▾). The button's summary shows what's on (Guide Lines ON, helpers ON, active filter) or “Helpers OFF”. Guide Lines moved up from beside 🎓 Lessons into this button; the 🎓 Lessons heading stays above the lesson tabs. Helpers still start OFF, Engine bar still ON, lessons still turn Guide Lines ON. Welcome/onboarding/tutorial-breakdown wording updated.

**v2.1.3:** 🤖 **Bot Mode brought out, Modes tab removed** — the Mode drop-down toolbar under 🌐 Play a Friend is gone. **🤖 Bot Mode** is now its own button above the board (it shows Play Yourself or the bot tier you're playing); tap it to open the picker — Play Yourself (both sides) or the six bot tiers First Steps ~400 → Expert ~1900 Elo — and picking one closes it. Bot strength no longer lives in ⚙️ Settings. **⚙️ Settings collapses**: it's closed until tapped (▸/▾), its categories stay collapsed, and opening Settings closes Bot Mode and vice versa. You play ⚪ White / ⚫ Black stays beside Bot Mode. Welcome, onboarding and tutorial-breakdown wording updated to match.

**v2.1.2:** 🎓 **Guide Lines button at the bottom beside Lessons** — the Guide Lines on/off toggle moved out of ⚙️ Settings and now sits at the bottom beside the **🎓 Lessons** heading, right above the Openings / Mates / Puzzles / History tabs, so it's one tap while you learn. Same behaviour: starts OFF, lessons turn them ON, tap to toggle any time. Welcome and tutorial-breakdown wording updated to point to the new spot.

**v2.1.1:** 👋 **Welcome + tutorial video in Gregory's order, quicker** — first slide/chapter is **Get Started**, then the tools and buttons in order: **Modes first, then the Moves bar & Guide Lines, then Lessons** (Learn Bot + Coach Narrator), **then Puzzles**, then History, Settings, More, and Rules — have fun at the end. Tutorial video re-recorded quicker: **3:04** (was 5:09), 9 chapters matching the welcome. **No Female/Male/Default voice picker** — both narrator voice drop-downs removed; Read Aloud automatically uses the most natural English voice on the device.

**v2.1.0:** 📊 **Engine bar** — a vertical bar on the side of the board shows who is winning: White fills from White's side (it flips with the board), the gold line is even, and the number is pawns ahead (+ White, − Black; M means mate next move). It uses a short search of the same engine the bot plays with and updates every move. Toggle it on or off with **Engine bar** in the 💡 Moves bar above the board — your choice is remembered.

**v2.0.9:** 🤖 **Learn Bot** — a **🤖 Learn Bot** button in the lesson banner makes the move in the lesson for you, so you can watch it and learn. It is lesson-aware and strict: it only ever plays the exact next move of the active Opening/Mate lesson (or the exact next solution move of a mating-pattern lesson), never an off-book suggestion or another line. If you wander off the lesson line it plays nothing and tells you to Undo & Retry or restart. The welcome lesson instructions, tutorial breakdown and Settings → 🎓 Lessons now explain it.

**v2.0.8:** 🌐 **Play a Friend above Modes** — the 🌐 Play a Friend bar now sits above the Mode drop-down toolbar (order: Play a Friend → Modes / You play / Settings → 💡 Moves → Filter Piece → turn header → board).

**v2.0.7:** 👋🎬 **Welcome + opt-in video explain everything** — the welcome now walks through the whole app in order: how to play, the Mode drop-down (Play Yourself, six bot tiers, Play a Friend rooms), the 💡 Moves helpers, Filter Piece and Guide Lines, Openings/Mates lessons (Watch and Hands-On), the Coach Narrator, Read Aloud and voice moves, Puzzles, Daily Puzzle, Name That Mate and the Endgame Trainer, History and game review, every Settings category, Install/Share/Leaderboard/Support/Donate/Pro — ending with the rules and “have fun”. The optional tutorial video was re-recorded to explain everything the same way, and the written breakdown under it matches.

**v2.0.6:** 🔊 **Narrator starts on your slide** — tapping Narrate in the welcome now starts reading from the slide on screen (for example the Move helpers / arrows slide) and continues through the slides after it.

**v2.0.5:** 🎓 **Guide Lines** — welcome, onboarding, tutorial and Settings now simply explain how Guide Lines work: a small yellow arrow and glowing squares show the suggested lesson or book move, they start OFF, lessons turn them ON, and they can be toggled in ⚙️ Settings → 🎓 Lessons.

**v2.0.4:** 🟡 **Guide Lines** — Learning Mode is now called **Guide Lines** everywhere players see it: the ⚙️ Settings → 🎓 Lessons toggle ("Guide Lines: OFF/ON"), welcome and onboarding slides, tutorial breakdown and the coach banner. Same behaviour: separate from the 💡 Moves helpers, OFF to start, lessons turn them ON, small yellow arrow + glowing squares show the lesson/book move.

**v2.0.3:** ♕♖♗♘ **Promotion picker + Reset beside Live** — a pawn reaching the last row now offers **Queen / Rook / Bishop / Knight** (tap, keyboard Q/R/B/N, or say the piece name); it never auto-queens, in normal games, lessons, puzzles and Play a Friend. Underpromotions are recorded properly (=N, =R, =B in history, resume and online sync). The ↺ Reset board button moved from the 💡 Moves bar to beside the **Live • n/n** badge under the board, and the ⚪ White / ⚫ Black side buttons were removed from the welcome screen (side choice stays in the **You play** toolbar above the board).

**v2.0.2:** 👋 **Welcome & Rules at the top** — the 👋 Welcome & Rules button moved from the bottom of the page to the top, right under PopMash Home, so it is easy to find and replay any time.

**v2.0.1:** ↺ **Reset board beside the Moves switches** — the Reset board button moved down from the top toolbar into the 💡 Moves bar, right beside the move-helper switches above the board.

**v2.0.0:** ⚪⚫ **Turn header keeps track** — the small header below the piece filters reads "⚪ White moves first" at the start, then after the first move it switches to "⚫ Black to move" / "⚪ White to move" (inverting black-on-white / white-on-black, with check, checkmate and stalemate shown) so it always says whose turn it is.

**v1.9.9:** Music settings copy clarified in plain words — Music turns music on/off, Switch track only changes the song, music gets quieter while the narrator speaks (no more “ducks”).

# luminachess

**v1.9.8:** ⚪ **White/Black-to-move pill removed** — the top "⚪ White to move / ⚫ Black to move" pill is gone entirely, so there's no button-looking element to confuse with the **You play ⚪ White / ⚫ Black** side chooser. The ⚪ White moves first header below the filters stays.

**v1.9.7:** 🎙 **Narrator clearer + slower in Learning Mode** — Coach Narrator speech drops to 0.82× in Learning Mode (0.90× in a normal game, was 0.98×), long sentences split at commas for natural pauses, and chess notation is spoken clearly ("e2 → e4" becomes "e 2 to e 4", castling/check/checkmate said as words; on-screen text unchanged). Lesson pacing waits longer per word to match. The welcome/How-to Narrate voice is slower too (0.88×, shorter chunks).

**v1.9.6:** 🎙 **Coach Narrator under the Opening Book** — the 🎙 Coach Narrator card now sits below the Opening Book / study banner (and above the Openings/Mates/Puzzles/History tabs), so the book guidance reads first and the coach explanation follows under it.

**v1.9.5:** 🎓 **Learning Mode explained separately + smaller yellow arrows + violet previous-move border** — the welcome slides and welcome tour now have their own Learning Mode step, separate from the 💡 Moves helpers: it starts OFF on the open board/vs the bot, lessons turn it ON, a small yellow arrow + glowing squares show the lesson/book move, and the toggle lives in ⚙️ Settings → 🎓 Lessons. The yellow Learning arrow is about half as thick with a smaller head. The previous-move (Highlight last move) border is now violet instead of yellow, so it can never be confused with Learning Mode.

**v1.9.4:** ♟️ **Simpler side controls** — one place to pick your colour: the **You play ⚪ White / ⚫ Black** buttons. The ⚪/⚫ "to move" pill at the top is now just a turn indicator (not a button), and the duplicate ⇅ Flip button is gone, so there's no confusion between whose turn it is and which side you play. The ⚪ White moves first header now sits below the piece filters.

**v1.9.3:** 🟡 **Yellow lines default OFF, fixed** — Learning Mode (the gold/yellow guidance arrow and glowing squares) now starts OFF on the open board and vs the bot; starting a lesson turns it on, and the Settings toggle still works any time. Also fixed stale Arrows/lines staying on the board after turning that helper OFF (they were never cleared). Existing saved open games get Learning Mode switched OFF once.

**v1.9.2:** ⚪ **White moves first** — a small header at the beginning of the page, above the controls, so it's clear who moves first before you pick a side or start.

**v1.9.1:** 🌐 **Play a Friend above both** — the 🌐 Play a Friend bar now sits above the 💡 Moves bar, and the Filter Piece row moved up from under the board to sit directly below 💡 Moves (order: Play a Friend → Moves → Filters → board).

**v1.9.0:** 🎬 **Short tutorial video, opt-in at the end of the welcome** — a 54-second narrated breakdown (open board vs yourself, choosing White/Black, the 💡 Moves bar and what each of the four helpers does). It only loads if tapped, closing returns to the welcome, and it can be replayed any time from ⚙️ Settings → App. Embedded in `tutorial-video.js` (generated from local `tutorial.mp4`) so it works offline with no binary upload.

**v1.8.9:** ♟️ **Open board, play yourself** — after the welcome you land on an open board moving both sides, and you choose ⚪ White or ⚫ Black before you start (welcome buttons + a "You play" chooser in the toolbar; your side sits at the bottom, White moves first). The 💡 Moves helpers moved out of Settings into a bar right above the board, and all four (legal-move lighting, piece colors, arrows/lines, highlight last move) now default **OFF** — a one-time reset for existing players, then your taps are remembered. The welcome slides explain how each helper works.

**v1.8.8:** ⚪⚫ **Turn badge switches sides for real** — tapping ⚪ White to move (or ⇅ Flip) now makes you Black vs the bot: the bot plays White first, then the badge flips to ⚫ Black to move and inverts to a black badge with white text (White to move = white badge, black text). Reset as Black also lets the bot move first.


**v1.8.7:** 🔊 **Narrator learns How to Play + Rules** — tapping Narrate on the welcome now speaks How to Play, Rules and Good to Know in full (not just the slide on screen); flipping slides no longer stops it, a stuck/silent utterance is skipped after ~8s so narration keeps going, and poor network voices fall back to the device default voice.

**v1.8.6:** 🩹 **Freeze fix** — the 🔊 Sound toggle repainted its label on every page change, which retriggered itself forever and could freeze the game blank on open. It now only touches the page when the label actually changes.

**v1.8.5:** 🔊 Narrate fixed on phones (Android Chrome was cancelling the speech before it started) + 🔊 Sound: ON/OFF master switch on the main window — music and effects at a comfortable volume, remembered; Narrate still speaks when tapped.
**v1.8.3:** ❤️ Donate button at the bottom — popmashgames@gmail.com, with a thank-you message: it helps keep these games free and supports local families in the developer's area.
**v1.8.2:** 💬 Support & Feedback + 💡 Suggest a Game popups fixed — real buttons (not mail links), direct tap handling, centred form that always shows; Send auto-emails popmashgames@gmail.com with thank-you.
**v1.8.2:** 👋 Welcome slides — Welcome, How to Play and Rules, with Skip.

**v1.8.0:** 💬 Support & Feedback + 💡 Suggest a Game popups with fill-out fields; Send automatically emails popmashgames@gmail.com and shows a thank-you message (email/copy fallback if auto-send fails).
LuminaChess — interactive chess learning studio

**v1.8.0:** 📧 Support & suggestions now go to popmashgames@gmail.com.

**v1.8.4:** 🔊 Narrate button in How to Play / Rules (and the welcome slides) — tap to hear the rules read aloud, tap again to stop.
