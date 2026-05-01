<?php
/**
 * Server-side rendering for the Wing Services List block.
 *
 * @package WingServicesList
 *
 * @var array    $attributes Block attributes.
 * @var string   $content    Saved block content.
 * @var WP_Block $block      Block instance.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$default_services = array(
	array(
		'title'       => __( 'Strategy', 'wing-services-list' ),
		'description' => __( 'Clarify the work, define the path, and prioritize the next move.', 'wing-services-list' ),
		'icon'        => '01',
		'visualId'    => 0,
		'visualUrl'   => '',
		'visualAlt'   => '',
		'linkUrl'     => '',
		'linkLabel'   => __( 'Learn more', 'wing-services-list' ),
		'featured'    => false,
	),
	array(
		'title'       => __( 'Design', 'wing-services-list' ),
		'description' => __( 'Turn service ideas into polished experiences that are easy to understand.', 'wing-services-list' ),
		'icon'        => '02',
		'visualId'    => 0,
		'visualUrl'   => '',
		'visualAlt'   => '',
		'linkUrl'     => '',
		'linkLabel'   => __( 'Learn more', 'wing-services-list' ),
		'featured'    => true,
	),
	array(
		'title'       => __( 'Delivery', 'wing-services-list' ),
		'description' => __( 'Launch, measure, and improve with practical systems built for real teams.', 'wing-services-list' ),
		'icon'        => '03',
		'visualId'    => 0,
		'visualUrl'   => '',
		'visualAlt'   => '',
		'linkUrl'     => '',
		'linkLabel'   => __( 'Learn more', 'wing-services-list' ),
		'featured'    => false,
	),
);

$layout       = isset( $attributes['layout'] ) ? sanitize_key( $attributes['layout'] ) : 'cards';
$columns      = isset( $attributes['columns'] ) ? absint( $attributes['columns'] ) : 3;
$show_visuals = ! isset( $attributes['showVisuals'] ) || (bool) $attributes['showVisuals'];
$show_links   = ! isset( $attributes['showLinks'] ) || (bool) $attributes['showLinks'];
$image_shape  = isset( $attributes['imageShape'] ) ? sanitize_key( $attributes['imageShape'] ) : 'rounded';
$theme        = isset( $attributes['theme'] ) ? sanitize_key( $attributes['theme'] ) : 'light';
$accent_color = isset( $attributes['accentColor'] ) ? sanitize_hex_color( $attributes['accentColor'] ) : '#FF6D43';

if ( ! in_array( $layout, array( 'cards', 'list' ), true ) ) {
	$layout = 'cards';
}

if ( $columns < 1 || $columns > 4 ) {
	$columns = 3;
}

if ( ! in_array( $image_shape, array( 'rounded', 'circle', 'square' ), true ) ) {
	$image_shape = 'rounded';
}

if ( ! in_array( $theme, array( 'light', 'muted', 'dark' ), true ) ) {
	$theme = 'light';
}

if ( ! $accent_color ) {
	$accent_color = '#FF6D43';
}

$services = isset( $attributes['services'] ) && is_array( $attributes['services'] )
	? $attributes['services']
	: $default_services;

$items = array();

foreach ( $services as $index => $service ) {
	if ( ! is_array( $service ) ) {
		continue;
	}

	$fallback    = isset( $default_services[ $index ] ) ? $default_services[ $index ] : array();
	$title       = isset( $service['title'] ) ? wp_kses_post( $service['title'] ) : ( $fallback['title'] ?? '' );
	$description = isset( $service['description'] ) ? wp_kses_post( $service['description'] ) : ( $fallback['description'] ?? '' );

	if ( '' === trim( wp_strip_all_tags( $title ) ) && '' === trim( wp_strip_all_tags( $description ) ) ) {
		continue;
	}

	$icon        = isset( $service['icon'] ) ? sanitize_text_field( $service['icon'] ) : ( $fallback['icon'] ?? sprintf( '%02d', $index + 1 ) );
	$visual_url  = isset( $service['visualUrl'] ) ? esc_url_raw( $service['visualUrl'] ) : '';
	$visual_alt  = isset( $service['visualAlt'] ) ? sanitize_text_field( $service['visualAlt'] ) : '';
	$link_url    = isset( $service['linkUrl'] ) ? esc_url_raw( $service['linkUrl'] ) : '';
	$link_label  = isset( $service['linkLabel'] ) ? sanitize_text_field( $service['linkLabel'] ) : '';
	$is_featured = isset( $service['featured'] ) ? (bool) $service['featured'] : ! empty( $fallback['featured'] );

	if ( '' === $visual_url && isset( $service['imageUrl'] ) ) {
		$visual_url = esc_url_raw( $service['imageUrl'] );
	}

	if ( '' === $visual_alt && isset( $service['imageAlt'] ) ) {
		$visual_alt = sanitize_text_field( $service['imageAlt'] );
	}

	$items[] = array(
		'title'       => $title,
		'description' => $description,
		'icon'        => $icon,
		'visual_url'  => $visual_url,
		'visual_alt'  => $visual_alt,
		'link_url'    => $link_url,
		'link_label'  => $link_label ? $link_label : __( 'Learn more', 'wing-services-list' ),
		'featured'    => $is_featured,
	);
}

if ( empty( $items ) ) {
	return;
}

$heading = isset( $attributes['heading'] ) ? wp_kses_post( $attributes['heading'] ) : __( 'Services that move the work forward', 'wing-services-list' );
$intro   = isset( $attributes['intro'] ) ? wp_kses_post( $attributes['intro'] ) : __( 'Shape each service with a title, short description, and a visual.', 'wing-services-list' );

$has_heading = '' !== trim( wp_strip_all_tags( $heading ) );
$has_intro   = '' !== trim( wp_strip_all_tags( $intro ) );
$heading_id  = $has_heading ? wp_unique_id( 'wing-services-list-heading-' ) : '';

$classes = array(
	'wing-services-list',
	'wing-services-list--layout-' . $layout,
	'wing-services-list--shape-' . $image_shape,
	'wing-services-list--theme-' . $theme,
	$show_visuals ? 'has-visuals' : 'has-no-visuals',
);

$wrapper_args = array(
	'class' => implode( ' ', array_map( 'sanitize_html_class', $classes ) ),
	'style' => '--wing-services-columns:' . $columns . ';--wing-services-accent:' . esc_attr( $accent_color ) . ';',
);

if ( $has_heading ) {
	$wrapper_args['aria-labelledby'] = $heading_id;
} else {
	$wrapper_args['aria-label'] = __( 'Services', 'wing-services-list' );
}

$wrapper_attributes = get_block_wrapper_attributes( $wrapper_args );
?>

<section <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<?php if ( $has_heading || $has_intro ) : ?>
		<header class="wing-services-list__header">
			<?php if ( $has_heading ) : ?>
				<h2 id="<?php echo esc_attr( $heading_id ); ?>" class="wing-services-list__heading"><?php echo $heading; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></h2>
			<?php endif; ?>

			<?php if ( $has_intro ) : ?>
				<p class="wing-services-list__intro"><?php echo $intro; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></p>
			<?php endif; ?>
		</header>
	<?php endif; ?>

	<ul class="wing-services-list__items">
		<?php foreach ( $items as $item ) : ?>
			<?php
			$item_classes = array( 'wing-services-list__item' );

			if ( $item['featured'] ) {
				$item_classes[] = 'is-featured';
			}

			if ( ! $show_visuals || ( '' === $item['visual_url'] && '' === $item['icon'] ) ) {
				$item_classes[] = 'has-no-visual';
			}
			?>
			<li class="wing-services-list__list-item">
				<article class="<?php echo esc_attr( implode( ' ', $item_classes ) ); ?>">
					<?php if ( $show_visuals && ( '' !== $item['visual_url'] || '' !== $item['icon'] ) ) : ?>
						<figure class="wing-services-list__visual">
							<?php if ( '' !== $item['visual_url'] ) : ?>
								<img src="<?php echo esc_url( $item['visual_url'] ); ?>" alt="<?php echo esc_attr( $item['visual_alt'] ); ?>" loading="lazy" decoding="async">
							<?php else : ?>
								<span class="wing-services-list__icon" aria-hidden="true"><?php echo esc_html( $item['icon'] ); ?></span>
							<?php endif; ?>
						</figure>
					<?php endif; ?>

					<div class="wing-services-list__content">
						<?php if ( '' !== trim( wp_strip_all_tags( $item['title'] ) ) ) : ?>
							<h3 class="wing-services-list__title"><?php echo $item['title']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></h3>
						<?php endif; ?>

						<?php if ( '' !== trim( wp_strip_all_tags( $item['description'] ) ) ) : ?>
							<p class="wing-services-list__description"><?php echo $item['description']; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></p>
						<?php endif; ?>

						<?php if ( $show_links && '' !== $item['link_url'] ) : ?>
							<a class="wing-services-list__link" href="<?php echo esc_url( $item['link_url'] ); ?>">
								<?php echo esc_html( $item['link_label'] ); ?>
							</a>
						<?php endif; ?>
					</div>
				</article>
			</li>
		<?php endforeach; ?>
	</ul>
</section>
