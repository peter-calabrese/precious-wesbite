CREATE TABLE IF NOT EXISTS photos (
                                             id BIGINT GENERATED ALWAYS AS IDENTITY,
                                             created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
                                             image_taken TIMESTAMPTZ,
                                             image_url TEXT NOT NULL,

                                             CONSTRAINT photos_pkey PRIMARY KEY (id)
);
