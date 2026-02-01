CREATE TABLE IF NOT EXISTS public.metadata (
                                               id BIGINT GENERATED ALWAYS AS IDENTITY,
                                               title TEXT,
                                               description TEXT,
                                               created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
                                               photo_id BIGINT NOT NULL,

                                               CONSTRAINT metadata_pkey PRIMARY KEY (id),

                                               CONSTRAINT metadata_photo_id_fkey
                                                   FOREIGN KEY (photo_id)
                                                       REFERENCES public.photos (id)
                                                       ON DELETE CASCADE,

                                               CONSTRAINT uq_metadata_photo_id UNIQUE (photo_id)
);
