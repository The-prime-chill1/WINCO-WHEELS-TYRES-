export function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function productGroup(department, group) {
  const { id, name, image, alt, applications, types } = group;
  return types.map((entry) => {
    const type = typeof entry === 'string' ? { name: entry } : entry;
    return {
      id: `${department}-${id}-${slugify(type.name)}`,
      name: type.name,
      department,
      category: id,
      categoryName: name,
      type: type.name,
      brand: null,
      demo: true,
      sizes: [],
      specifications: {},
      compatibility: [],
      features: [],
      description: `${type.name} in the ${name.toLowerCase()} range. Share your requirements with WINCO to discuss suitable options.`,
      ...type,
      images: type.images ?? [{ src: image, alt }],
      applications: type.applications ?? applications,
    };
  });
}

export function group(department, id, name, image, alt, applications, types) {
  return productGroup(department, { id, name, image, alt, applications, types });
}

export function tyre(name, sizes, applications, description, features) {
  return { name, sizes, ...(applications && { applications }), ...(description && { description }), ...(features && { features }) };
}
