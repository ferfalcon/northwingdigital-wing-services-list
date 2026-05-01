import { __ } from '@wordpress/i18n';
import {
	BlockControls,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	Button,
	ColorPalette,
	PanelBody,
	RangeControl,
	SelectControl,
	TextControl,
	ToggleControl,
	ToolbarButton,
	ToolbarGroup,
} from '@wordpress/components';

import './editor.scss';

const DEFAULT_ACCENT = '#FF6D43';

const DEFAULT_SERVICES = [
	{
		title: __( 'Strategy', 'wing-services-list' ),
		description: __(
			'Clarify the work, define the path, and prioritize the next move.',
			'wing-services-list'
		),
		icon: '01',
		visualId: 0,
		visualUrl: '',
		visualAlt: '',
		linkUrl: '',
		linkLabel: __( 'Learn more', 'wing-services-list' ),
		featured: false,
	},
	{
		title: __( 'Design', 'wing-services-list' ),
		description: __(
			'Turn service ideas into polished experiences that are easy to understand.',
			'wing-services-list'
		),
		icon: '02',
		visualId: 0,
		visualUrl: '',
		visualAlt: '',
		linkUrl: '',
		linkLabel: __( 'Learn more', 'wing-services-list' ),
		featured: true,
	},
	{
		title: __( 'Delivery', 'wing-services-list' ),
		description: __(
			'Launch, measure, and improve with practical systems built for real teams.',
			'wing-services-list'
		),
		icon: '03',
		visualId: 0,
		visualUrl: '',
		visualAlt: '',
		linkUrl: '',
		linkLabel: __( 'Learn more', 'wing-services-list' ),
		featured: false,
	},
];

const PALETTE = [
	{ name: __( 'Coral', 'wing-services-list' ), color: DEFAULT_ACCENT },
	{ name: __( 'Indigo', 'wing-services-list' ), color: '#4338ca' },
	{ name: __( 'Rose', 'wing-services-list' ), color: '#be123c' },
	{ name: __( 'Amber', 'wing-services-list' ), color: '#b45309' },
	{ name: __( 'Slate', 'wing-services-list' ), color: '#334155' },
];

const TITLE_FORMATS = [ 'core/bold', 'core/italic' ];
const BODY_FORMATS = [ 'core/bold', 'core/italic', 'core/link' ];

const padNumber = ( number ) =>
	number < 10 ? `0${ number }` : String( number );

const getField = ( service, fallback, keys, defaultValue ) => {
	const fieldKeys = Array.isArray( keys ) ? keys : [ keys ];

	for ( const key of fieldKeys ) {
		if ( Object.prototype.hasOwnProperty.call( service, key ) ) {
			return service[ key ];
		}
	}

	for ( const key of fieldKeys ) {
		if ( Object.prototype.hasOwnProperty.call( fallback, key ) ) {
			return fallback[ key ];
		}
	}

	return defaultValue;
};

const normalizeService = ( service = {}, index = 0 ) => {
	const fallback = DEFAULT_SERVICES[ index ] || {};
	const number = padNumber( index + 1 );
	const currentService =
		service && typeof service === 'object' ? service : {};

	return {
		title: getField( currentService, fallback, 'title', '' ),
		description: getField( currentService, fallback, 'description', '' ),
		icon: getField( currentService, fallback, 'icon', number ),
		visualId: Number(
			getField( currentService, fallback, 'visualId', 0 ) || 0
		),
		visualUrl: getField(
			currentService,
			fallback,
			[ 'visualUrl', 'imageUrl' ],
			''
		),
		visualAlt: getField(
			currentService,
			fallback,
			[ 'visualAlt', 'imageAlt' ],
			''
		),
		linkUrl: getField( currentService, fallback, 'linkUrl', '' ),
		linkLabel: getField(
			currentService,
			fallback,
			'linkLabel',
			__( 'Learn more', 'wing-services-list' )
		),
		featured: Boolean(
			getField( currentService, fallback, 'featured', false )
		),
	};
};

const getServices = ( services ) => {
	if ( ! Array.isArray( services ) || ! services.length ) {
		return DEFAULT_SERVICES;
	}

	return services.map( normalizeService );
};

const getNewService = ( length ) => ( {
	title: __( 'New service', 'wing-services-list' ),
	description: __(
		'Describe the outcome this service creates for customers.',
		'wing-services-list'
	),
	icon: padNumber( length + 1 ),
	visualId: 0,
	visualUrl: '',
	visualAlt: '',
	linkUrl: '',
	linkLabel: __( 'Learn more', 'wing-services-list' ),
	featured: false,
} );

function ServiceVisual( { service, index, updateService, showVisuals } ) {
	if ( ! showVisuals ) {
		return null;
	}

	return (
		<figure className="wing-services-list__visual wing-services-list-editor__visual">
			{ service.visualUrl ? (
				<img
					src={ service.visualUrl }
					alt={ service.visualAlt || '' }
					loading="lazy"
				/>
			) : (
				<span className="wing-services-list__icon" aria-hidden="true">
					{ service.icon || padNumber( index + 1 ) }
				</span>
			) }

			<div className="wing-services-list-editor__media-actions">
				<MediaUploadCheck>
					<MediaUpload
						allowedTypes={ [ 'image' ] }
						value={ service.visualId }
						onSelect={ ( media ) =>
							updateService( index, {
								visualId: media?.id || 0,
								visualUrl:
									media?.sizes?.large?.url ||
									media?.sizes?.medium?.url ||
									media?.url ||
									'',
								visualAlt:
									media?.alt ||
									media?.title ||
									service.visualAlt ||
									'',
							} )
						}
						render={ ( { open } ) => (
							<Button
								variant="secondary"
								size="small"
								onClick={ open }
							>
								{ service.visualUrl
									? __(
											'Replace image',
											'wing-services-list'
									  )
									: __(
											'Choose image',
											'wing-services-list'
									  ) }
							</Button>
						) }
					/>
				</MediaUploadCheck>

				{ service.visualUrl && (
					<Button
						variant="tertiary"
						size="small"
						isDestructive
						onClick={ () =>
							updateService( index, {
								visualId: 0,
								visualUrl: '',
								visualAlt: '',
							} )
						}
					>
						{ __( 'Remove', 'wing-services-list' ) }
					</Button>
				) }
			</div>
		</figure>
	);
}

function ServiceItemEditor( {
	service,
	index,
	updateService,
	moveService,
	removeService,
	total,
	showVisuals,
	showLinks,
} ) {
	return (
		<li className="wing-services-list__list-item wing-services-list-editor__list-item">
			<article
				className={
					'wing-services-list__item wing-services-list-editor__service' +
					( service.featured ? ' is-featured' : '' )
				}
			>
				<ServiceVisual
					service={ service }
					index={ index }
					updateService={ updateService }
					showVisuals={ showVisuals }
				/>

				<div className="wing-services-list__content wing-services-list-editor__content">
					<RichText
						tagName="h3"
						className="wing-services-list__title"
						value={ service.title }
						placeholder={ __(
							'Service title',
							'wing-services-list'
						) }
						allowedFormats={ TITLE_FORMATS }
						onChange={ ( title ) =>
							updateService( index, { title } )
						}
					/>
					<RichText
						tagName="p"
						className="wing-services-list__description"
						value={ service.description }
						placeholder={ __(
							'Short service description',
							'wing-services-list'
						) }
						allowedFormats={ BODY_FORMATS }
						onChange={ ( description ) =>
							updateService( index, { description } )
						}
					/>

					<div className="wing-services-list-editor__fields">
						{ showVisuals && (
							<TextControl
								label={ __(
									'Fallback visual text',
									'wing-services-list'
								) }
								value={ service.icon }
								onChange={ ( icon ) =>
									updateService( index, { icon } )
								}
								__nextHasNoMarginBottom
							/>
						) }

						{ showVisuals && service.visualUrl && (
							<TextControl
								label={ __(
									'Image alt text',
									'wing-services-list'
								) }
								value={ service.visualAlt }
								onChange={ ( visualAlt ) =>
									updateService( index, { visualAlt } )
								}
								__nextHasNoMarginBottom
							/>
						) }

						{ showLinks && (
							<TextControl
								label={ __( 'Link URL', 'wing-services-list' ) }
								type="url"
								value={ service.linkUrl }
								onChange={ ( linkUrl ) =>
									updateService( index, { linkUrl } )
								}
								__nextHasNoMarginBottom
							/>
						) }

						{ showLinks && (
							<TextControl
								label={ __(
									'Link label',
									'wing-services-list'
								) }
								value={ service.linkLabel }
								onChange={ ( linkLabel ) =>
									updateService( index, { linkLabel } )
								}
								__nextHasNoMarginBottom
							/>
						) }
					</div>
				</div>
			</article>

			<div className="wing-services-list-editor__service-actions">
				<ToggleControl
					label={ __( 'Feature this service', 'wing-services-list' ) }
					checked={ service.featured }
					onChange={ ( featured ) =>
						updateService( index, { featured } )
					}
					__nextHasNoMarginBottom
				/>

				<div className="wing-services-list-editor__order-actions">
					<Button
						variant="tertiary"
						size="small"
						disabled={ index === 0 }
						onClick={ () => moveService( index, index - 1 ) }
					>
						{ __( 'Move Up', 'wing-services-list' ) }
					</Button>
					<Button
						variant="tertiary"
						size="small"
						disabled={ index === total - 1 }
						onClick={ () => moveService( index, index + 1 ) }
					>
						{ __( 'Move Down', 'wing-services-list' ) }
					</Button>
					<Button
						variant="tertiary"
						size="small"
						isDestructive
						disabled={ total < 2 }
						onClick={ () => removeService( index ) }
					>
						{ __( 'Remove', 'wing-services-list' ) }
					</Button>
				</div>
			</div>
		</li>
	);
}

export default function Edit( { attributes, setAttributes } ) {
	const services = getServices( attributes.services );
	const columns = Math.min(
		Math.max( Number( attributes.columns || 3 ), 1 ),
		4
	);
	const layout = [ 'cards', 'list' ].includes( attributes.layout )
		? attributes.layout
		: 'cards';
	const showVisuals = attributes.showVisuals !== false;
	const showLinks = attributes.showLinks !== false;
	const imageShape = attributes.imageShape || 'rounded';
	const theme = attributes.theme || 'light';
	const accentColor = attributes.accentColor || DEFAULT_ACCENT;
	const blockProps = useBlockProps( {
		className: [
			'wing-services-list',
			`wing-services-list--layout-${ layout }`,
			`wing-services-list--shape-${ imageShape }`,
			`wing-services-list--theme-${ theme }`,
			showVisuals ? 'has-visuals' : 'has-no-visuals',
		].join( ' ' ),
		style: {
			'--wing-services-columns': columns,
			'--wing-services-accent': accentColor,
		},
	} );

	const commitServices = ( nextServices ) => {
		setAttributes( {
			services: nextServices.map( normalizeService ),
		} );
	};

	const updateService = ( index, changes ) => {
		commitServices(
			services.map( ( service, serviceIndex ) =>
				serviceIndex === index ? { ...service, ...changes } : service
			)
		);
	};

	const moveService = ( from, to ) => {
		if ( to < 0 || to >= services.length ) {
			return;
		}

		const nextServices = [ ...services ];
		const [ item ] = nextServices.splice( from, 1 );

		nextServices.splice( to, 0, item );
		commitServices( nextServices );
	};

	const removeService = ( index ) => {
		commitServices(
			services.filter(
				( _service, serviceIndex ) => serviceIndex !== index
			)
		);
	};

	const addService = () => {
		commitServices( [ ...services, getNewService( services.length ) ] );
	};

	return (
		<>
			<BlockControls>
				<ToolbarGroup>
					<ToolbarButton
						label={ __( 'Add service', 'wing-services-list' ) }
						text={ __( 'Add service', 'wing-services-list' ) }
						onClick={ addService }
					/>
				</ToolbarGroup>
			</BlockControls>

			<InspectorControls>
				<PanelBody
					title={ __( 'Display settings', 'wing-services-list' ) }
					initialOpen
				>
					<SelectControl
						label={ __( 'Layout', 'wing-services-list' ) }
						value={ layout }
						options={ [
							{
								label: __( 'Cards', 'wing-services-list' ),
								value: 'cards',
							},
							{
								label: __( 'List', 'wing-services-list' ),
								value: 'list',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { layout: value } )
						}
						__nextHasNoMarginBottom
					/>
					<RangeControl
						label={ __( 'Columns', 'wing-services-list' ) }
						value={ columns }
						min={ 1 }
						max={ 4 }
						onChange={ ( value ) =>
							setAttributes( { columns: value || 1 } )
						}
						__nextHasNoMarginBottom
					/>
					<SelectControl
						label={ __( 'Visual shape', 'wing-services-list' ) }
						value={ imageShape }
						options={ [
							{
								label: __( 'Rounded', 'wing-services-list' ),
								value: 'rounded',
							},
							{
								label: __( 'Circle', 'wing-services-list' ),
								value: 'circle',
							},
							{
								label: __( 'Square', 'wing-services-list' ),
								value: 'square',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { imageShape: value } )
						}
						__nextHasNoMarginBottom
					/>
					<SelectControl
						label={ __( 'Surface', 'wing-services-list' ) }
						value={ theme }
						options={ [
							{
								label: __( 'Light', 'wing-services-list' ),
								value: 'light',
							},
							{
								label: __( 'Muted', 'wing-services-list' ),
								value: 'muted',
							},
							{
								label: __( 'Dark', 'wing-services-list' ),
								value: 'dark',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { theme: value } )
						}
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __( 'Show visuals', 'wing-services-list' ) }
						checked={ showVisuals }
						onChange={ ( value ) =>
							setAttributes( { showVisuals: value } )
						}
						__nextHasNoMarginBottom
					/>
					<ToggleControl
						label={ __( 'Show links', 'wing-services-list' ) }
						checked={ showLinks }
						onChange={ ( value ) =>
							setAttributes( { showLinks: value } )
						}
						__nextHasNoMarginBottom
					/>
				</PanelBody>

				<PanelBody
					title={ __( 'Accent color', 'wing-services-list' ) }
					initialOpen={ false }
				>
					<ColorPalette
						colors={ PALETTE }
						value={ accentColor }
						onChange={ ( value ) =>
							setAttributes( {
								accentColor: value || DEFAULT_ACCENT,
							} )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<section { ...blockProps }>
				<header className="wing-services-list__header">
					<RichText
						tagName="h2"
						className="wing-services-list__heading"
						value={ attributes.heading }
						placeholder={ __(
							'Add a services heading',
							'wing-services-list'
						) }
						allowedFormats={ TITLE_FORMATS }
						onChange={ ( heading ) => setAttributes( { heading } ) }
					/>
					<RichText
						tagName="p"
						className="wing-services-list__intro"
						value={ attributes.intro }
						placeholder={ __(
							'Add optional intro text',
							'wing-services-list'
						) }
						allowedFormats={ BODY_FORMATS }
						onChange={ ( intro ) => setAttributes( { intro } ) }
					/>
				</header>

				<ul className="wing-services-list__items wing-services-list-editor__items">
					{ services.map( ( service, index ) => (
						<ServiceItemEditor
							key={ index }
							service={ service }
							index={ index }
							total={ services.length }
							updateService={ updateService }
							moveService={ moveService }
							removeService={ removeService }
							showVisuals={ showVisuals }
							showLinks={ showLinks }
						/>
					) ) }
				</ul>

				<Button
					variant="primary"
					onClick={ addService }
					className="wing-services-list-editor__add"
				>
					{ __( 'Add service', 'wing-services-list' ) }
				</Button>
			</section>
		</>
	);
}
