const gulp = require('gulp');
const browserSync = require('browser-sync').create();
const dartSass = require('sass');
const sass = require('gulp-sass')(dartSass);
const { exec } = require('child_process'); // <-- ADDED: Lets Gulp run terminal commands

// 1. Your existing Sass task (unchanged)
gulp.task('sass', () => {
    return gulp.src('./assets/sass/**/*.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(gulp.dest('./assets/css'))
        .pipe(browserSync.stream());
});

// 2. NEW: Encrypts all HTML files in src/ into your root folder (./)
gulp.task('encrypt', (cb) => {
    exec(
        'npx staticrypt src/*.html -d . -p aragats -t src/authenticate.tpl --remember 30 --short',
        (err, stdout, stderr) => {
            if (err) {
                console.error(stderr);
            }
            cb(err);
        }
    );
});

// 3. NEW: Helper task so BrowserSync reloads AFTER encryption finishes
gulp.task('encrypt-and-reload', gulp.series('encrypt', (done) => {
    browserSync.reload();
    done();
}));

// 4. UPDATED: Runs both 'sass' and 'encrypt' on startup, then watches src/*.html
gulp.task('serve', gulp.series('sass', 'encrypt', () => {
    browserSync.init({
        server: {
            baseDir: './'
        }
    });

    gulp.watch('./assets/sass/**/*.scss', gulp.series('sass'));
    gulp.watch(['./src/*.html', './src/*.tpl'], gulp.series('encrypt-and-reload'));
    gulp.watch('./*.html').on('change', browserSync.reload); // Reloads on index.html, a.html, or b.html
}));

// 5. UPDATED: Watches both Sass and src/*.html even if you run `gulp watch` without BrowserSync
gulp.task('watch', () => {
    gulp.watch('./assets/sass/**/*.scss', gulp.series('sass'));
    gulp.watch(['./src/*.html', './src/*.tpl'], gulp.series('encrypt-and-reload')); // <-- ADDED
});

gulp.task('default', gulp.series('serve'));