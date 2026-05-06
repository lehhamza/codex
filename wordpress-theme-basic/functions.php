<?php
/**
 * Theme functions
 *
 * @package Basic_Codex_Theme
 */

function basic_codex_theme_setup() {
  add_theme_support( 'title-tag' );
  add_theme_support( 'post-thumbnails' );
}
add_action( 'after_setup_theme', 'basic_codex_theme_setup' );

function basic_codex_theme_assets() {
  wp_enqueue_style( 'basic-codex-theme-style', get_stylesheet_uri(), array(), '1.0.0' );
}
add_action( 'wp_enqueue_scripts', 'basic_codex_theme_assets' );
