<?php
/**
 * Main template file
 *
 * @package Basic_Codex_Theme
 */

get_header();
?>

<main class="container">
  <?php if ( have_posts() ) : ?>
    <?php while ( have_posts() ) : the_post(); ?>
      <article id="post-<?php the_ID(); ?>" <?php post_class( 'post' ); ?>>
        <h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
        <?php the_excerpt(); ?>
      </article>
    <?php endwhile; ?>

    <?php the_posts_navigation(); ?>
  <?php else : ?>
    <p><?php esc_html_e( 'No posts found.', 'basic-codex-theme' ); ?></p>
  <?php endif; ?>
</main>

<?php
get_footer();
