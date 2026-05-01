<?php
// This file is generated. Do not modify it manually.
return array(
	'wing-services-list' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'northwing/wing-services-list',
		'version' => '0.1.0',
		'title' => 'Wing Services List',
		'category' => 'widgets',
		'icon' => 'index-card',
		'description' => 'Create and display an editor-managed list of services with titles, descriptions, visuals, and links.',
		'keywords' => array(
			'services',
			'service list',
			'wing'
		),
		'attributes' => array(
			'heading' => array(
				'type' => 'string',
				'default' => 'Services that move the work forward'
			),
			'intro' => array(
				'type' => 'string',
				'default' => 'Shape each service with a title, short description, and a visual.'
			),
			'services' => array(
				'type' => 'array',
				'default' => array(
					array(
						'title' => 'Strategy',
						'description' => 'Clarify the work, define the path, and prioritize the next move.',
						'icon' => '01',
						'visualId' => 0,
						'visualUrl' => '',
						'visualAlt' => '',
						'linkUrl' => '',
						'linkLabel' => 'Learn more',
						'featured' => false
					),
					array(
						'title' => 'Design',
						'description' => 'Turn service ideas into polished experiences that are easy to understand.',
						'icon' => '02',
						'visualId' => 0,
						'visualUrl' => '',
						'visualAlt' => '',
						'linkUrl' => '',
						'linkLabel' => 'Learn more',
						'featured' => true
					),
					array(
						'title' => 'Delivery',
						'description' => 'Launch, measure, and improve with practical systems built for real teams.',
						'icon' => '03',
						'visualId' => 0,
						'visualUrl' => '',
						'visualAlt' => '',
						'linkUrl' => '',
						'linkLabel' => 'Learn more',
						'featured' => false
					)
				)
			),
			'layout' => array(
				'type' => 'string',
				'default' => 'cards'
			),
			'columns' => array(
				'type' => 'number',
				'default' => 3
			),
			'showVisuals' => array(
				'type' => 'boolean',
				'default' => true
			),
			'showLinks' => array(
				'type' => 'boolean',
				'default' => true
			),
			'imageShape' => array(
				'type' => 'string',
				'default' => 'rounded'
			),
			'accentColor' => array(
				'type' => 'string',
				'default' => '#FF6D43'
			),
			'theme' => array(
				'type' => 'string',
				'default' => 'light'
			)
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'color' => array(
				'background' => true,
				'text' => true
			),
			'html' => false,
			'spacing' => array(
				'margin' => true,
				'padding' => true
			)
		),
		'textdomain' => 'wing-services-list',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	)
);
