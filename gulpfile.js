const gulp = require('gulp');
const browserSync = require('browser-sync').create();
const dartSass = require('sass');
const sass = require('gulp-sass')(dartSass);

gulp.task('sass', () => {
    return gulp.src('./assets/sass/**/*.scss')
        .pipe(sass().on('error', sass.logError))
        .pipe(gulp.dest('./assets/css'))
        .pipe(browserSync.stream());
});

gulp.task('serve', gulp.series('sass', () => {
    browserSync.init({
        server: {
            baseDir: './'
        }
    });

    gulp.watch('./assets/sass/**/*.scss', gulp.series('sass'));
    gulp.watch('./*.html').on('change', browserSync.reload);
}));

gulp.task('watch', () => {
    gulp.watch('./assets/sass/**/*.scss', gulp.series('sass'));
});

gulp.task('default', gulp.series('serve'));