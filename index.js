<<<<<<< HEAD
require("dotenv").config()

const { Telegraf, Markup } = require("telegraf")
const fs = require("fs")

const bot = new Telegraf(process.env.BOT_TOKEN)

// 🔥 KANAL USERNAME
const CHANNEL = "@kinolar_uzb1l"

// ADMIN
const ADMIN_PASSWORD = "HPR"

let adminMode = {}
let waitingMovie = {}
let deleteMode = {}

// ================= MOVIES DB =================
function loadMovies() {

    if (!fs.existsSync("movies.json")) {
        fs.writeFileSync("movies.json", "{}")
    }

    return JSON.parse(fs.readFileSync("movies.json"))
}

function saveMovies(data) {
    fs.writeFileSync(
        "movies.json",
        JSON.stringify(data, null, 2)
    )
}

// ================= CHECK SUB =================
async function isJoined(ctx) {
    try {
        const member = await ctx.telegram.getChatMember(
            CHANNEL,
            ctx.from.id
        )

        return (
            member.status === "member" ||
            member.status === "creator" ||
            member.status === "administrator"
        )
    } catch (e) {
        return false
    }
}

// ================= START =================
bot.start(async (ctx) => {

    const joined = await isJoined(ctx)

    if (!joined) {
        return ctx.reply(
            "📢 Botdan foydalanish uchun kanalga obuna bo‘ling!",
            Markup.inlineKeyboard([
                [
                    Markup.button.url(
                        "📢 Kanalga obuna bo‘lish",
                        `https://t.me/${CHANNEL.replace("@", "")}`
                    )
                ],
                [
                    Markup.button.callback(
                        "✅ Tekshirish",
                        "check_sub"
                    )
                ]
            ])
        )
    }

    ctx.reply("🎬 Kino kodini yuboring")
})

// ================= CHECK BUTTON =================
bot.action("check_sub", async (ctx) => {

    const joined = await isJoined(ctx)

    if (!joined) {
        return ctx.answerCbQuery("❌ Siz hali obuna bo‘lmadingiz")
    }

    await ctx.answerCbQuery("✅ Tasdiqlandi")

    ctx.reply("🎬 Endi kino kodini yuboring")
})

// ================= ADMIN LOGIN =================
bot.hears(ADMIN_PASSWORD, (ctx) => {

    adminMode[ctx.from.id] = true

    ctx.reply(
        "🔐 Admin panelga xush kelibsiz",
        Markup.keyboard([
            ["➕ Kino qo‘shish", "❌ Kino o‘chirish"],
            ["📊 Statistika", "🚪 Chiqish"]
        ]).resize()
    )
})

// ================= EXIT =================
bot.hears("🚪 Chiqish", (ctx) => {

    if (!adminMode[ctx.from.id]) return

    delete adminMode[ctx.from.id]

    ctx.reply(
        "❌ Admin paneldan chiqdingiz",
        Markup.removeKeyboard()
    )
})

// ================= ADD MOVIE =================
bot.hears("➕ Kino qo‘shish", (ctx) => {

    if (!adminMode[ctx.from.id]) return

    waitingMovie[ctx.from.id] = {
        step: "code"
    }

    ctx.reply("🎬 Kino kodini yuboring")
})

// ================= DELETE MOVIE =================
bot.hears("❌ Kino o‘chirish", (ctx) => {

    if (!adminMode[ctx.from.id]) return

    deleteMode[ctx.from.id] = true

    ctx.reply("🗑 O‘chiriladigan kino kodini yuboring")
})

// ================= STATS =================
bot.hears("📊 Statistika", (ctx) => {

    if (!adminMode[ctx.from.id]) return

    const movies = loadMovies()

    ctx.reply(`📦 Jami kinolar: ${Object.keys(movies).length}`)
})

// ================= TEXT HANDLER =================
bot.on("text", async (ctx) => {

    const userId = ctx.from.id
    const text = ctx.message.text

    // ADMIN DELETE MODE
    if (deleteMode[userId]) {

        const movies = loadMovies()

        if (movies[text]) {

            delete movies[text]
            saveMovies(movies)

            delete deleteMode[userId]

            return ctx.reply("✅ Kino o‘chirildi")
        }

        delete deleteMode[userId]

        return ctx.reply("❌ Bunday kod topilmadi")
    }

    // ADD MOVIE FLOW
    if (
        waitingMovie[userId] &&
        waitingMovie[userId].step === "code"
    ) {

        waitingMovie[userId].code = text
        waitingMovie[userId].step = "video"

        return ctx.reply("📹 Endi videoni yuboring")
    }

    // USER SEARCH
    const movies = loadMovies()

    if (movies[text]) {

        return ctx.replyWithVideo(
            movies[text],
            {
                caption: "🎬 Kino topildi 🍿 Sizga Maroqli Tomosha tilaymiz."
            }
        )
    }

    // IGNORE ADMIN PASSWORD
    if (text === ADMIN_PASSWORD) return

    ctx.reply("❌ Bu kod ostida kino topilmadi")
})

// ================= SAVE VIDEO =================
bot.on("video", (ctx) => {

    const userId = ctx.from.id

    if (
        waitingMovie[userId] &&
        waitingMovie[userId].step === "video"
    ) {

        const code = waitingMovie[userId].code
        const fileId = ctx.message.video.file_id

        const movies = loadMovies()

        movies[code] = fileId

        saveMovies(movies)

        delete waitingMovie[userId]

        return ctx.reply(`✅ Kino saqlandi\n🎬 Kod: ${code}`)
    }
})

bot.launch()

=======
require("dotenv").config()

const { Telegraf, Markup } = require("telegraf")
const fs = require("fs")

const bot = new Telegraf(process.env.BOT_TOKEN)

// 🔥 KANAL USERNAME
const CHANNEL = "@kinolar_uzb1l"

// ADMIN
const ADMIN_PASSWORD = "HPR"

let adminMode = {}
let waitingMovie = {}
let deleteMode = {}

// ================= MOVIES DB =================
function loadMovies() {

    if (!fs.existsSync("movies.json")) {
        fs.writeFileSync("movies.json", "{}")
    }

    return JSON.parse(fs.readFileSync("movies.json"))
}

function saveMovies(data) {
    fs.writeFileSync(
        "movies.json",
        JSON.stringify(data, null, 2)
    )
}

// ================= CHECK SUB =================
async function isJoined(ctx) {
    try {
        const member = await ctx.telegram.getChatMember(
            CHANNEL,
            ctx.from.id
        )

        return (
            member.status === "member" ||
            member.status === "creator" ||
            member.status === "administrator"
        )
    } catch (e) {
        return false
    }
}

// ================= START =================
bot.start(async (ctx) => {

    const joined = await isJoined(ctx)

    if (!joined) {
        return ctx.reply(
            "📢 Botdan foydalanish uchun kanalga obuna bo‘ling!",
            Markup.inlineKeyboard([
                [
                    Markup.button.url(
                        "📢 Kanalga obuna bo‘lish",
                        `https://t.me/${CHANNEL.replace("@", "")}`
                    )
                ],
                [
                    Markup.button.callback(
                        "✅ Tekshirish",
                        "check_sub"
                    )
                ]
            ])
        )
    }

    ctx.reply("🎬 Kino kodini yuboring")
})

// ================= CHECK BUTTON =================
bot.action("check_sub", async (ctx) => {

    const joined = await isJoined(ctx)

    if (!joined) {
        return ctx.answerCbQuery("❌ Siz hali obuna bo‘lmadingiz")
    }

    await ctx.answerCbQuery("✅ Tasdiqlandi")

    ctx.reply("🎬 Endi kino kodini yuboring")
})

// ================= ADMIN LOGIN =================
bot.hears(ADMIN_PASSWORD, (ctx) => {

    adminMode[ctx.from.id] = true

    ctx.reply(
        "🔐 Admin panelga xush kelibsiz",
        Markup.keyboard([
            ["➕ Kino qo‘shish", "❌ Kino o‘chirish"],
            ["📊 Statistika", "🚪 Chiqish"]
        ]).resize()
    )
})

// ================= EXIT =================
bot.hears("🚪 Chiqish", (ctx) => {

    if (!adminMode[ctx.from.id]) return

    delete adminMode[ctx.from.id]

    ctx.reply(
        "❌ Admin paneldan chiqdingiz",
        Markup.removeKeyboard()
    )
})

// ================= ADD MOVIE =================
bot.hears("➕ Kino qo‘shish", (ctx) => {

    if (!adminMode[ctx.from.id]) return

    waitingMovie[ctx.from.id] = {
        step: "code"
    }

    ctx.reply("🎬 Kino kodini yuboring")
})

// ================= DELETE MOVIE =================
bot.hears("❌ Kino o‘chirish", (ctx) => {

    if (!adminMode[ctx.from.id]) return

    deleteMode[ctx.from.id] = true

    ctx.reply("🗑 O‘chiriladigan kino kodini yuboring")
})

// ================= STATS =================
bot.hears("📊 Statistika", (ctx) => {

    if (!adminMode[ctx.from.id]) return

    const movies = loadMovies()

    ctx.reply(`📦 Jami kinolar: ${Object.keys(movies).length}`)
})

// ================= TEXT HANDLER =================
bot.on("text", async (ctx) => {

    const userId = ctx.from.id
    const text = ctx.message.text

    // ADMIN DELETE MODE
    if (deleteMode[userId]) {

        const movies = loadMovies()

        if (movies[text]) {

            delete movies[text]
            saveMovies(movies)

            delete deleteMode[userId]

            return ctx.reply("✅ Kino o‘chirildi")
        }

        delete deleteMode[userId]

        return ctx.reply("❌ Bunday kod topilmadi")
    }

    // ADD MOVIE FLOW
    if (
        waitingMovie[userId] &&
        waitingMovie[userId].step === "code"
    ) {

        waitingMovie[userId].code = text
        waitingMovie[userId].step = "video"

        return ctx.reply("📹 Endi videoni yuboring")
    }

    // USER SEARCH
    const movies = loadMovies()

    if (movies[text]) {

        return ctx.replyWithVideo(
            movies[text],
            {
                caption: "🎬 Kino topildi 🍿 Sizga Maroqli Tomosha tilaymiz."
            }
        )
    }

    // IGNORE ADMIN PASSWORD
    if (text === ADMIN_PASSWORD) return

    ctx.reply("❌ Bu kod ostida kino topilmadi")
})

// ================= SAVE VIDEO =================
bot.on("video", (ctx) => {

    const userId = ctx.from.id

    if (
        waitingMovie[userId] &&
        waitingMovie[userId].step === "video"
    ) {

        const code = waitingMovie[userId].code
        const fileId = ctx.message.video.file_id

        const movies = loadMovies()

        movies[code] = fileId

        saveMovies(movies)

        delete waitingMovie[userId]

        return ctx.reply(`✅ Kino saqlandi\n🎬 Kod: ${code}`)
    }
})

bot.launch()

>>>>>>> a7f6b4d1487d9752175aaf810d9122cd1aac7009
console.log("🚀 Bot ishga tushdi")